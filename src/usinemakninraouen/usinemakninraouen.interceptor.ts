import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class UsinemakninraouenInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => transformResponse(data))
    );
  }
}

function transformResponse(data: any) {
  if (Array.isArray(data)) {
    return data.map(transformOne);
    
  }
  return transformOne(data);
}

function transformOne(item: any) {
  if (!item || typeof item !== 'object') return item;

  const hasUsineShape = Object.prototype.hasOwnProperty.call(item, 'status')
    && Object.prototype.hasOwnProperty.call(item, 'nom');

  if (!hasUsineShape) return item;

  return item.status === true ? item : { nom: item.nom };
}
