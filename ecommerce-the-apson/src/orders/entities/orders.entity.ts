import { Users } from 'src/users/entities/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { orderDetails } from './orderDetails.entity';

@Entity({
  name: 'Orders',
})
export class Orders {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  date: Date;

  @ManyToOne(() => Users, (user) => user.order)
  @JoinColumn({ name: 'user_id' })
  user: Users;

  @OneToOne(() => orderDetails, (orderDetail) => orderDetail.order)
  orderDetail: orderDetails[];
}
