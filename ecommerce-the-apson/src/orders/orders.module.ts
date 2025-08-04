import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Orders } from './entities/orders.entity';
import { orderDetails } from './entities/orderDetails.entity';
import { Products } from 'src/products/entity/products.entity';
import { Users } from 'src/users/entities/user.entity';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
  imports: [TypeOrmModule.forFeature([Orders, orderDetails, Products, Users])],
})
export class OrdersModule {}
