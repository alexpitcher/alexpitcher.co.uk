import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {DevFrame,ProjectLinks} from './index';
import {devProjects,DevProject,imagePath} from '../../portfolio/dev-content';
import styles from '../../css/dev.module.css';
export default function Detail({p}:{p:DevProject}) {
    const dialog=useRef<HTMLDialogElement>(null);
    const [active,setActive]=useState(0);
    const [copied,setCopied]=useState(false);
    const shots=p.shots||[];
    const selected=shots[active];
    function open(i:number){setActive(i);dialog.current?.showModal();}
    useEffect(()=>{const d=dialog.current;if(!d)return;function key(e:KeyboardEvent){if(e.key==='ArrowLeft')setActive(v=>(v+shots.length-1)%shots.length);if(e.key==='ArrowRight')setActive(v=>(v+1)%shots.length)}d.addEventListener('keydown',key);return()=>d.removeEventListener('keydown',key)},[shots.length]);
    async function share(){try{await navigator.clipboard.writeText(window.location.href.split('#')[0]);setCopied(true);setTimeout(()=>setCopied(false),2200)}catch{setCopied(false)}}
    return <DevFrame title={p.name} description={p.description}>
        <div className={styles.detailTop}><Link href="/dev/#projects">← All projects</Link><button onClick={share}>{copied?'Link copied':'Copy project link'}</button></div>
        <article className={styles.detail}><span className={styles.type}>{p.type} · {p.status}</span><h1>{p.name}</h1><p className={styles.lede}>{p.description}</p><p className={styles.detailText}>{p.detail}</p><ProjectLinks p={p}/>
        {shots.length>0&&<section className={styles.detailGallery} id="screenshots"><div className={styles.sectionHead}><h2>Screenshots</h2><span>{shots.length} images</span></div><div className={styles.shotGrid}>{shots.map((s,i)=><figure id={s.file} key={s.file} className={s.portrait?styles.portrait:''}><button className={styles.shotButton} onClick={()=>open(i)} aria-label={'Enlarge: '+s.caption}><img src={imagePath(s)} alt={s.caption}/><span>⤢</span></button><figcaption>{s.caption} <a href={s.source}>PR ↗</a> <a href={imagePath(s)}>Image ↗</a></figcaption></figure>)}</div></section>}
        <section className={styles.bottom}><h2>Try it or get involved</h2>{p.repo?<><p>Check the repository for setup instructions, version requirements and open issues.</p><ProjectLinks p={p}/></>:<p>This project is not currently published for installation.</p>}</section></article>
        {selected&&<dialog className={styles.lightbox} ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}><div className={styles.lightbar}><span>{active+1} / {shots.length}</span><button onClick={()=>dialog.current?.close()} aria-label="Close screenshot">Close ✕</button></div><img src={imagePath(selected)} alt={selected.caption}/><div className={styles.lightbar}><button onClick={()=>setActive(v=>(v+shots.length-1)%shots.length)} aria-label="Previous screenshot">← Previous</button><p>{selected.caption}</p><button onClick={()=>setActive(v=>(v+1)%shots.length)} aria-label="Next screenshot">Next →</button></div></dialog>}
    </DevFrame>;
}
export function getStaticPaths(){return{paths:devProjects.map(p=>({params:{slug:p.slug}})),fallback:false}}
export function getStaticProps({params}){const p=devProjects.find(project=>project.slug===params.slug);return p?{props:{p}}:{notFound:true}}
