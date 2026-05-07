import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Category } from "./category.entity";
import { Repository } from "typeorm";

@Injectable()
export class CategoryService{
    constructor(@InjectRepository(Category) private categoryRepository:Repository<Category>){}
    findAll(){
        return this.categoryRepository.find();
    }
    create(category:Partial<Category>){
        const newCategory = this.categoryRepository.create(category);
        return this.categoryRepository.save(newCategory);
    }
    findOne(id:number){
        return this.categoryRepository.findOneBy({id});
    }
}