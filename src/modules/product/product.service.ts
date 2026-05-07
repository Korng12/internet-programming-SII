import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Product } from "./product.entity";
import { Repository } from "typeorm";

@Injectable()
export class ProductService{
    constructor (@InjectRepository(Product) private productRepository: Repository<Product>){}
    findAll(){
        return this.productRepository.find();
    }
    findOne(id:number){
        return this.productRepository.findOneBy({id});
    }
    create(product:Partial<Product>){
        const newProduct = this.productRepository.create(product);
        return this.productRepository.save(newProduct);
    }
}