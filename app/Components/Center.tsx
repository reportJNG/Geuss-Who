'use client';
import styles from './Center.module.css';
import { useState,useRef} from 'react';
import Image from 'next/image';
import { predictageloader} from '../lib/predictage';
import { predictgenderloader } from '../lib/predictgender';
import { predictnatloader } from '../lib/predictnat';
export default function Center(){
const [loading,setLoading]=useState(false);
const [fill,setFill]=useState(false);
const [name,setName]=useState('');
const [gender,setGender]=useState('');//false = man+true =women
const [age,setAge]=useState(0);
const [country,setCountry]=useState('');
const mp3 = useRef<HTMLAudioElement>(null);
const reseted=()=>{
    setFill(false);
    setLoading(false);
    setGender('');
    setAge(0);
    setName('');
    setCountry('');
}
const geussingloader=async(name:string)=>{
    const newname=name.trim().replace(/[^a-zA-Z]/g, "");
    const a=await predictageloader(newname);
    const g=await predictgenderloader(newname);
    const c=await predictnatloader(newname);
    setLoading(true);
    setGender(g);
    setAge(a);
    setCountry(c);
    mp3.current?.play();
    setTimeout(() => {
        setLoading(false);
        setFill(true);
    }, 4000);
}
  return(
    <div className={styles.container}>
    <audio ref={mp3} src="/hmm.mp3" style={{ display: "none" }} />

        {!loading&&!fill&& 
        <div className={styles.box}>
            <div className={styles.minibox}>
                <h3 className={styles.title}>Put Name And Let Him Geuss</h3>
                <p className={styles.minititle}>Gender & Age & Country</p>
                <input type="text" name="name" placeholder='Name ...' maxLength={10} min={2} value={name} onChange={(e)=>setName(e.target.value)} className={styles.inputField} />
            </div>
                <button className={styles.buttongeuss} onClick={()=>geussingloader(name)}>Click Me</button>
        </div>}
        {
        loading&&
        <div className={styles.loding}>
                        <p className={styles.loadingtxt}>Loading ...</p>
        </div>
        }
        {!loading&&fill&&
        <div className={styles.boxresult}>
                <div className={styles.image}>
                        <Image src={gender==='male'?'https://t4.ftcdn.net/jpg/06/58/77/37/360_F_658773707_VZ7a8AJBSdhjLXAwgdnnytD1L4zSAhLL.jpg':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRntB_wgtABlUE_aaAN6w0pMPZPlY4zgVONgg&s'} alt='photo' width={60} height={60}/>
                </div>
                <div className={styles.minibxrs}>
                    <p className={styles.txt}>Name: {name}</p>
                    <p className={styles.txt}>Age: {age}</p>
                    <p className={styles.txt}>Gender: {gender}</p>
                    <p className={styles.txt}>Country: {country}</p>
                </div>
                <button className={styles.btnreset} onClick={reseted}>Try Again</button>
        </div>
        }
    </div>
  ) 
}