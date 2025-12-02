
export const predictageloader = async(name:string):Promise<number>=>{
    const res = await fetch(`https://api.agify.io/?name=${name}`);
    const data = await res.json();
    return data.age;
}