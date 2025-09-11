import { paymentApi } from './payment-api'
import { ExecuteIntentData, ExecuteIntentResponse } from './payment-api.type';

export async function executeIntent(body: ExecuteIntentData): Promise<ExecuteIntentResponse> {
  const { data } = await paymentApi.post('/intent/execute', body);

  return data;
}
