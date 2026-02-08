import { Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

export abstract class BaseEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @CreateDateColumn({ name: 'CreatedAt', type: 'datetime' })
  createdAt!: Date;

  @Column({ name: 'CreatedBy', nullable: true })
  createdBy?: number;

  @Column({ name: 'UpdatedAt', type: 'datetime', nullable: true })
  updatedAt?: Date | null;

  @Column({ name: 'UpdatedBy', nullable: true })
  updatedBy?: number | null;

  @Column({ default: true })
  isActive!: boolean;
}
