import { paymentApi } from './payment-api'
import { IntentEntity as IntentEntityApiType } from './payment-api.type';
import { IntentEntity } from '../../types/intent.type';
import { mapIntentEntityApiToIntentEntity } from './payment-api.mappers';

export async function getIntent(id: string): Promise<IntentEntity> {
  const { data } = await paymentApi.get<IntentEntityApiType>(`/intent/${id}`);

  return mapIntentEntityApiToIntentEntity(data);
}
