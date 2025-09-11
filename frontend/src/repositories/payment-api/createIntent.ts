import { paymentApi } from './payment-api'
import { CreateIntentData, IntentEntity as IntentEntityApiType } from './payment-api.type';
import { IntentEntity } from '../../types/intent.type';
import { mapIntentEntityApiToIntentEntity } from './payment-api.mappers';
import { config } from '../../config';

export async function createIntent(body: CreateIntentData): Promise<IntentEntity> {
  const { data } = await paymentApi.post<IntentEntityApiType>('/intent', { ...body, successRedirect: config.SUCCESS_REDIRECT, failureRedirect: config.FAILURE_REDIRECT });

  return mapIntentEntityApiToIntentEntity(data);
}
