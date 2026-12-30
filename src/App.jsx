import React,{useEffect,useRef,useState} from 'react';
import {levels} from './questions';
import {ArrowLeft,Play,BookOpen,GraduationCap,Search,Star,LockKeyhole,Lightbulb,Check,ChevronRight,RotateCcw,Trophy,X,Volume2,VolumeX} from 'lucide-react';
import './style.css';
const KEY='debugging-detective-v1', initial={unlocked:1,completed:{},best:{}};
function read(){try{return {...initial,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return initial}}
function StarRow({earned=0,big=false}){return <div className={'stars '+(big?'big':'')}>{[0,1,2,3,4].map(i=><Star key={i} fill={i<earned?'#f5c34d':'#d8d0bf'} color={i<earned?'#39291e':'#8e826f'}/>)}</div>}
function Detective({small=false}){return <img className={'detectiveAsset '+(small?'small':'')} src={small?'/assets/Squad_Member_03_Partner.png':'/assets/Squad_Member_01_Girl.png'} alt="Detektif"/>}
export default function App(){
    const [page,S]=useState('home'),[progress,P]=useState(read),[level,L]=useState(1),[qi,Q]=useState(0),[selected,A]=useState(null),[feedback,F]=useState(null),[earned,E]=useState([]),[hints,H]=useState(3),[hintOpen,HO]=useState(false),[win,W]=useState(false),[material,M]=useState(false);
    const bgmRef=useRef(null);
    //bgm kasus
    const bgmkasusRef=useRef(null);

    const [bgmOn,setBgmOn]=useState(false);

    useEffect(() => {if (page === 'home' && bgmRef.current) {bgmRef.current.volume = 0.70;bgmRef.current.play().then(() => setBgmOn(true)).catch(() => setBgmOn(false));}}, [page]);
    useEffect(()=>localStorage.setItem(KEY,JSON.stringify(progress)),[progress]);
    useEffect(()=>{if(page==='game')bgmRef.current?.pause()},[page]);
    const lv=levels[level-1],q=lv.questions[qi];
    const playBgm=async()=>{
        if(!bgmRef.current)return;
        bgmRef.current.volume=.70;
        try{await bgmRef.current.play();setBgmOn(true)}catch{setBgmOn(false)}
    };
    const toggleBgm=()=>{
        const activeBgm = page==='game' ? bgmkasusRef.current: bgmRef.current;
        if(!activeBgm)return;
        if(activeBgm.paused){
            activeBgm.volume=page==='game'?0.50:0.70;
            activeBgm.play().then(() => setBgmOn(true)).catch(() => setBgmOn(false));
        }
        else{activeBgm.pause();setBgmOn(false)}
    };
    const stopBgm=()=>{
        if(bgmRef.current){
            bgmRef.current.pause();
            setBgmOn(false)
        }
    };
    const start=id=>{
        stopBgm();
        if(bgmkasusRef.current){
            bgmkasusRef.current.pause();
            bgmkasusRef.current.volume=0.50;
            bgmkasusRef.current.play().then(()=>setBgmOn(true)).catch(()=>setBgmOn(false));
        }
        L(id);Q(0);A(null);F(null);E([]);H(3);HO(false);W(false);S('game');
    };
    const check=()=>{if(selected===null||feedback?.correct)return;let ok=selected===q.answer;F({correct:ok});if(ok)E(old=>old.includes(qi)?old:[...old,qi])};
    const next=()=>{if(qi<4){Q(qi+1);A(null);F(null);HO(false)}else{P(old=>({...old,completed:{...old.completed,[level]:true},unlocked:Math.max(old.unlocked,Math.min(10,level+1)),best:{...old.best,[level]:Math.max(old.best[level]||0,earned.length)}}));W(true)}};
    const reset=()=>{if(confirm('Hapus semua progres permainan?'))P(initial)};
    return <main>
    <audio ref={bgmRef} src="/assets/audio/bgm-beranda.mp3" loop autoPlay preload="auto"/>
    <audio ref={bgmkasusRef} src="/assets/audio/bgm-kasus1-8.mp3" loop preload="auto"/>
    <button className="bgmControl" onClick={toggleBgm} aria-label={bgmOn?'Matikan musik latar':'Nyalakan musik latar'}>
        {bgmOn?<Volume2/>:<VolumeX/>}
        <span>{bgmOn?'BGM ON':'BGM OFF'}</span>
    </button>
    {page==='home'&&<section className="home"><img className="sceneBoard" src="/assets/Group.png" alt="Papan investigasi"/><img className="sceneWindow" src="/assets/Group (2).png" alt="Jendela dekorasi"/><img className="sceneShelf" src="/assets/02_aset_rak_buku_besar_chibi 1.png" alt="Rak buku"/><img className="sceneDesk" src="/assets/03_aset_meja_kerja_lampu_chibi 1.png" alt="Meja kerja"/><img className="scenePlant" src="/assets/Prop_Tanaman_Meja_Chibi.png" alt="Tanaman"/><img className="sceneClock" src="/assets/Prop_Jam_Dinding_Chibi.png" alt="Jam dinding"/><div className="hero"><label>MEDIA PEMBELAJARAN INTERAKTIF</label><div className="sign"><Search/><h1>Debugging Detective</h1><hr/></div><button className="primary play" onClick={()=>{playBgm();S('levels')}}><Play fill="currentColor"/> MULAI GAME</button><div className="homebuttons"><button onClick={()=>{playBgm();M(true)}}><BookOpen/> RINGKASAN MATERI</button><button onClick={()=>{playBgm();M(true)}}><GraduationCap/> MULAI BELAJAR</button></div></div><img className="homeGirl" src="/assets/Squad_Member_01_Girl.png" alt="Detektif Luna"/><img className="homeBoy" src="/assets/Asset_01_Chibi_Detective_Boy (1).png" alt="Detektif partner"/></section>}
    {page==='levels'&&<section className="levels"><header><button className="back" onClick={()=>{playBgm();S('home')}}><ArrowLeft/> BERANDA</button><h1>NOMOR KASUS</h1><div className="count"><Trophy/> {Object.keys(progress.completed).length}/10 SELESAI</div></header><div className="folders">{levels.map(v=>{let open=v.id<=progress.unlocked,done=!!progress.completed[v.id];return <button disabled={!open} onClick={()=>start(v.id)} className={'folder '+(!open?'locked ':'')+(done?'done ':'')+(open&&!done?'active':'')} key={v.id}><span className="status">{done?'SELESAI':open?'TERBUKA':'TERKUNCI'}</span><div className="folderInside"><b>KASUS #{String(v.id).padStart(3,'0')}</b>{open?<><small>{v.subtitle}</small><StarRow earned={progress.best[v.id]||0}/></>:<LockKeyhole size={40}/>}</div><strong>{done?'ULANGI MATERI':open?'MULAI KASUS':'TERKUNCI'}</strong></button>})}</div><div className="guide"><Detective small/><div><b>Detektif Luna:</b><p>Selesaikan KASUS #{String(progress.unlocked).padStart(3,'0')} untuk membuka kasus berikutnya!</p></div></div><button className="reset" onClick={reset}><RotateCcw/> Reset progres</button></section>}
    {page==='game'&&<section className="game"><header><button className="backText" onClick={()=>{bgmkasusRef.current?.pause();playBgm();S('levels')}}><ArrowLeft/> DAFTAR KASUS</button><b className="case">KASUS #{String(level).padStart(3,'0')}</b><div className="steps"><b>SOAL:</b>{[0,1,2,3,4].map(i=><span className={qi===i?'current':earned.includes(i)?'got':''} key={i}>{i+1}</span>)}</div><button className="hint" disabled={!hints||hintOpen} onClick={()=>{H(hints-1);HO(true)}}><Lightbulb/> PETUNJUK ({hints})</button></header><div className="playArea"><aside className="evidence"><div className="evidenceHead"><b>BERKAS BUKTI #{String(level).padStart(3,'0')}</b><i>STUDI KASUS</i></div><pre>{q.code}</pre><h4>Catatan Investigasi:</h4><p>Amati data bukti di atas dengan teliti sebelum menentukan kesimpulan pada panel soal.</p></aside><section className="quiz"><article><span className="tag">#{String(level).padStart(3,'0')} {q.title.toUpperCase()}</span><div className="story">{q.story}</div><p><b>Pertanyaan:</b> {q.prompt}</p></article><div className="options">{q.options.map((o,i)=><button key={i} onClick={()=>{if(!feedback?.correct){A(i);F(null)}}} className={(selected===i?'selected ':'')+(feedback?.correct&&i===q.answer?'right ':'')+(feedback&&!feedback.correct&&i===selected?'wrong':'')}><b>{String.fromCharCode(65+i)}</b>{o}{selected===i&&<small>DIPILIH</small>}</button>)}</div>{hintOpen&&<div className="hintbox"><Lightbulb/><div><b>Petunjuk Detektif</b><p>{q.hint}</p></div><button onClick={()=>HO(false)}><X/></button></div>}{feedback&&<div className={'feedback '+(feedback.correct?'success':'error')}><b>{feedback.correct?'✓ JAWABAN BENAR!':'✕ BELUM TEPAT'}</b><p>{feedback.correct?q.explanation:q.hint}</p></div>}<footer><div><StarRow earned={earned.length}/><b>{earned.length}/5 BINTANG</b></div>{feedback?.correct?<button className="primary" onClick={next}>{qi===4?'SELESAIKAN KASUS':'SOAL BERIKUTNYA'} <ChevronRight/></button>:<button className="primary" disabled={selected===null} onClick={check}>CEK JAWABAN <ChevronRight/></button>}</footer></section></div><div className="detectiveNote"><Detective small/><div><b>Detektif Ryan:</b><p>“Baca setiap opsi dengan cermat! Klik petunjuk jika kamu butuh bantuan.”</p></div></div></section>}
    {win&&
        <div className="overlay">
            <div className="banner"><Check/> Jawaban Benar! Analisis sesuai dengan berkas bukti!</div>
            
            <div className="win">
                <div className="winContent">
                {/* judul, bintang, skor, dan tombol */}
                    <h2>TERPECAHKAN!</h2><StarRow earned={5} big/>
                    <div className="score">
                        <b>Skor Pemahaman: 100/100</b>
                        <p>5 dari 5 Pertanyaan Dijawab Benar</p>
                        <small>1 soal benar = 1 bintang</small>
                    </div>
                    <div className="actions">
                        <button onClick={()=>{W(false);bgmkasusRef.current?.pause();playBgm();S('levels')}}>KEMBALI</button>
                        <button className="primary" onClick={()=>{W(false);if(level<10)start(level+1);else{playBgm();S('levels')}}}>{level<10?`KASUS #${String(level+1).padStart(3,'0')}`:'DAFTAR KASUS'} <ChevronRight/></button>
                    </div>
                </div>
            </div>
                
        </div>}
    {material&&
        <div className="overlay">
            <div className="material">
                <button className="close" onClick={()=>M(false)}><X/></button>
                <h2>Ringkasan Materi Debugging</h2>
                <p>Debugging adalah proses menemukan, menganalisis, dan memperbaiki kesalahan pada program.</p>
                <div className="materials">
                    <article>
                        <b>Syntax Error</b>
                        <p>Kesalahan penulisan kode seperti kurung atau tanda kutip yang tidak lengkap.</p>
                    </article>
                    <article>
                        <b>Runtime Error</b>
                        <p>Kesalahan yang muncul ketika program sedang dijalankan.</p>
                    </article>
                    <article>
                        <b>Logic Error</b>
                        <p>Program berjalan, tetapi hasilnya tidak sesuai harapan.</p>
                    </article>
                    <article>
                        <b>Langkah Debugging</b>
                        <p>Baca pesan error, periksa variabel, telusuri alur program, lalu uji perbaikannya.</p>
                    </article>
                </div>
                <button className="primary" onClick={()=>{M(false);S('levels')}}>MULAI BERLATIH</button>
            </div>
        </div>
    }
    </main>
}
