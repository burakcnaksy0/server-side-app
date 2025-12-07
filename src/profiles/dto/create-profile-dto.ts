import { IsString, Length } from "class-validator";

export class CreateProfileDto {
    @IsString()
    @Length(3,30)
    name: string;

    @IsString()
    surname: string;

    age: number;
}