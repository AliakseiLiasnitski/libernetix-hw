import { AxiosError } from 'axios';
import {
  BadRequestException,
  InternalServerErrorException,
  UnauthorizedException,
  ForbiddenException,
  NotFoundException,
  HttpException,
} from '@nestjs/common';

export function handleAxiosError(error: unknown): never {
  if (error instanceof AxiosError) {
    const { response } = error;

    if (response) {
      const status = response.status;
      const message =
        (response.data as any)?.message ||
        response.statusText ||
        'Error while processing the request';

      switch (status) {
        case 400:
          throw new BadRequestException(message);
        case 401:
          throw new UnauthorizedException(message);
        case 403:
          throw new ForbiddenException(message);
        case 404:
          throw new NotFoundException(message);
        default:
          if (status >= 500) {
            throw new InternalServerErrorException(
              'Server error, try again later.',
            );
          }
          throw new HttpException(message, status);
      }
    }
  }

  throw new InternalServerErrorException(
    (error as Error)?.message || 'Unknown error, try again later.',
  );
}

