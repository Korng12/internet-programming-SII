import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Category } from "../category/category.entity";

@Entity()
export class Product{
    @PrimaryGeneratedColumn()
    id!: number;
    @Column()
    name!: string;
    @Column("float")
    price!: number;
    @Column()
    categoryId!: number;
    @OneToOne(() => Category, category => category.id)
    @JoinColumn({ name: "categoryId" })
    category!: Category;
}