import { IsString, Length } from "class-validator";

export class UpdateProfileDto {
    @IsString()
    @Length(3,30)
    name: string;

    @IsString()
    surname: string;
    age: number;
}   