import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useIntentContext } from "../../contexts/IntentContext";
import { getIntent } from "../../repositories/payment-api/getIntent";
import { PaymentForm as PaymentFormComponent } from "../../components/forms/PaymentForm";
import { SimplePage } from "../../components/SimplePage";

export const PaymentForm: React.FC = () => {
  const { intentId } = useParams<{ intentId: string }>();
  const { intent, setIntent } = useIntentContext();
  const navigate = useNavigate();

  const [pending, setPending] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (intent?.id === intentId) {
      setPending(false);
    }

    const fetchIntent = async () => {
      try {
        const intent = await getIntent(intentId!);
        setIntent(intent);
        if (intent.status === "paid") {
          navigate("/success");
        } else if (intent.status === "failed") {
          navigate("/failure");
        }
      } catch (error) {
        setErrorMessage("Something went wrong.");
      } finally {
        setPending(false);
      }
    };

    fetchIntent();
  }, []);

  const context = useMemo(() => {
    if (pending) {
      return <div>Loading...</div>;
    }

    if (errorMessage) {
      return <div>{errorMessage}</div>;
    }

    return <PaymentFormComponent intent={intent!} />;
  }, [pending, errorMessage, intent]);

  return (
    <SimplePage>
      <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">
        Payment
      </h1>
      <div>{context}</div>
    </SimplePage>
  );
};
