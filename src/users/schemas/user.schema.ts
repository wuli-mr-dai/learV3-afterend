import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  name: string;

  @Prop({ required: false, default: '0' })
  money: string;

  @Prop({ required: false })
  address: string;

  @Prop({ required: true })
  keys: string;

  @Prop({ default: 'user' })
  role: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);

// 确保没有email相关的索引
UserSchema.index({ email: 1 }, { unique: false, sparse: true });