import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { REQUIRE_FEATURE } from 'src/subscription/decorators/require-features.decorator';


@Injectable()
export class FeatureGuard implements CanActivate {
    constructor(private reflector: Reflector) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const feature = this.reflector.get<string>(
        REQUIRE_FEATURE,
        ctx.getHandler()
    )

    if(!feature) return true;

    const req = ctx.switchToHttp().getRequest();
    const features = req.features;

    if(!features|| !features[feature]){
        throw new ForbiddenException(`Feature "${feature}" not available in your plan`);
    }

    return true;
  }
}
