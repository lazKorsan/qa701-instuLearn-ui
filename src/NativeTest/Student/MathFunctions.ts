export class MathFunctions {


    public static indexGenerator(minValue: number, maxValue: number) {

        return Math.floor((Math.random() * (maxValue - minValue + 1) + minValue));
    }


}