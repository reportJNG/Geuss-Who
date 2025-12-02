export const predictgenderloader=async(name:string):Promise<string>=>{
    const res = await fetch(`https://api.genderize.io/?name=${name}`);
    const data = await res.json();
    return data.gender;

}