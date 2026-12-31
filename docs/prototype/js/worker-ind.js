/* Naya prototype: Worker App IND (Indonesia).
   Same app as Worker App PH, other settings. Screens reuse the PH worker app's components (style.css, ind-app.css).
   Content comes from the Naya Indonesia prototype. Built so far: Home, sign up, ID check. */
const IND_X={
  bank:'<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="m12 2 8 5H4z"/>',
  bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
  video:'<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  buoy:'<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
  award:'<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>'};
const iSvg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IND_X[k]||IND_ICON[k]}</svg>`;

/* ---------- demo data ---------- */
const IND_EMP={lim:['Lim Family','emp-lim-family.jpg'],wong:['Wong Household','emp-wong-household.jpg'],tan:['Tan Household','emp-tan-household.jpg'],saud:['Al Saud Family','emp-al-saud.jpg'],co:['Example Company',''],foxconn:['Foxconn Taiwan','emp-foxconn-logo.png',1],sats:['SATS Ltd','emp-sats-logo.png',1]};
const IND_WORKERS={
  siti:{name:'Siti Nurhaliza',note:'Verified · Ready to find jobs',hello:'Welcome back',score:190,mode:'jobs',my:[0,0,0,0],
    jobs:[['wong','Domestic Helper','SGD 750/mo','Singapore',96],['tan','Infant Care Helper','HKD 4,990/mo','Hong Kong',86],['lim','Elderly Caregiver','SGD 850/mo','Singapore',86]]},
  dewi:{name:'Dewi Lestari',note:'Interview today',hello:'Welcome back',score:190,mode:'jobs',my:[0,1,1,0],
    interview:{emp:'lim',job:'Elderly Caregiver',on:'2026-11-24',at:'3:17 pm WIB'},
    jobs:[['lim','Elderly Caregiver','SGD 850/mo','Singapore',98],['foxconn','Quality Control Inspector','TWD 29,000/mo','Taiwan',86],['sats','Food Preparation Assistant','SGD 1,600/mo','Singapore',86]]},
  bambang:{name:'Bambang Wijaya',note:'Onboarding · Step 5 of 9',hello:'Getting you ready',score:215,mode:'ready',work:{emp:'lim',job:'Driver (Family)',to:'Singapore'}},
  yuni:{name:'Yuni Astuti',note:'First day at work',hello:'Working overseas',score:215,mode:'working',work:{emp:'wong',job:'Domestic Helper',to:'Singapore',start:'2026-11-24',end:'2028-11-23',pay:7}},
  melati:{name:'Melati Sari',note:'Working in Singapore since Jan 2026',hello:'Working overseas',score:215,mode:'working',work:{emp:'lim',job:'Elderly Caregiver',to:'Singapore',start:'2026-01-13',end:'2028-01-12',pay:7,started:1,acct:{home:'BRI •••• 4471'}}}};
const IND_COUNTRIES=[['Singapore',3,'sg'],['Taiwan',2,'tw'],['Saudi Arabia',2,'sa'],['Hong Kong',1,'hk']]; /* pictures: img/ind/city-*.svg, flag-*.svg */
const IND_EMPLOYERS=[['lim',565,1],['foxconn',450,2],['sats',450,1],['wong',445,1],['tan',325,1],['saud',325,2]];
/* Saved with the shared demo data, so Reset clears it too */
const indS=()=>{const s=S.ind||(S.ind={by:'countries'});if(!s.users){s.lang='id';s.users=indUsers();s.appS={stage:'home',email:IND_MAIL[s.w]||IND_MAIL.siti,tab:'home'}}if(!s.users[IND_MAIL.yuni])s.users[IND_MAIL.yuni]=indUsers()[IND_MAIL.yuni];return s};
const IND_MAIL={siti:'siti.nurhaliza@gmail.com',dewi:'dewi.lestari@gmail.com',bambang:'bambang.wijaya@gmail.com',melati:'melati.sari@gmail.com',yuni:'yuni.astuti@gmail.com'};
const indUsers=()=>Object.fromEntries(Object.entries(IND_MAIL).map(([w,e],i)=>[e,{pass:'demo1234',google:w==='siti',w,name:IND_WORKERS[w].name,psn:['3301055503960001','3201084107940002','3273011209900003','3578026411920004','3402085708950005'][i],kyc:true,phones:[{n:'+62 812 0000 000'+(i+1),v:true,main:true}]}]));

/* ---------- Indonesia settings for the shared sign up and ID check ---------- */
APP.ID={langs:[['id','ID'],['en','EN']],cc:'+62',ccs:[['+62','Indonesia']],phEx:'812 3456 7890',email:'rina.wulandari@gmail.com',support:'support@naya.app',
  mark:'brief',ben:[['brief','blue'],['wallet','green'],['shieldok','amber']],next:[['acc','amber',2],['brief','green',3]],idEx:'0000000000000000',consent:true,demoId:()=>IND_KTP.ok[0],jobProfile:true,canVerify:u=>!u.st||indCan(u),home:'Indonesia',homeBanks:['BCA','BRI','BNI','Bank Mandiri','BSI'], /* sample: the real list comes from the payment partner */
  me:()=>{const u=S.users[S.appS.email];return {name:u.name,dob:nikDob(u.psn),id:u.psn}},
  work:()=>{const u=S.users[S.appS.email],j=u.w&&IND_WORKERS[u.w].work;if(!j)return null;const e=IND_EMP[j.emp][0],a=u.acct||(u.acct={...j.acct});
    return {emp:e,to:j.to,rows:[['bldg','',t('emp'),e],['brief','amber',t('d_job'),j.job],['globe','green',t('d_to'),j.to]].concat(j.end?[['cal','',t('contract'),fmt(j.start)+' – '+fmt(j.end)]]:[]),sal:a.sal,home:a.home,save:(k,v)=>{a[k]=v}}},
  check:()=>indCheck(),tx:{
en:{pf_det_s:'Name, birth date, KTP',pf_det_n:'Filled in from your KTP after you verify.',pf_det_p:'From your KTP. To change it, contact Naya Admin.',priv_on:'You agreed on {d} that Naya may use your KTP and selfie.',priv_was:'You agreed that Naya may use your KTP and selfie.',ph_later:'You can verify this number later in Profile.',ph_added_s:'Verify it now, or later from Profile.',fill_id:'Fill demo KTP',welcome_t:'Work with peace, build a brighter future.',welcome_s:'The trusted app for Indonesian migrant workers.',ben1:'Find overseas jobs that match you',ben2:'Send money home with licensed partners',ben3:'Naya Shield: salary protection',
 ph_s2:'We use it to contact you about jobs and interviews.',cr_1s:'About 2 minutes. You need your KTP and a selfie.',cr_2t:'Build your job profile',cr_2s:'Employers use it to match you to jobs.',cr_3t:'Find overseas jobs',cr_3s:'See your match % and apply.',
 kyc_s:'A one-time check. After this you can apply for jobs.',psn:'KTP number (NIK)',idphoto:'Photo of your KTP',cf_kyc:'Send your KTP and selfie for verification?',nv_s:'Verify your identity first. Then you can apply for jobs.',nv_banner:'One-time check, about 2 minutes. Then you can apply for jobs.',
 nik_bad:'Enter the 16-digit NIK on your KTP.',cons:'I consent to Naya using my <b>KTP and selfie</b> to verify my identity.',cons_how:'How we use it',
 how_t:'How we use your KTP and selfie',how_1:'What we collect',how_1s:'Your NIK, a photo of your KTP, and your selfie.',how_2:'Why',how_2s:'To check that the KTP is yours and that you are 18 or older.',how_3:'How long we keep it',how_3s:'While your account is active, and up to 7 years after.',how_4:'Your rights',how_4s:'See, correct or withdraw in Profile → Privacy.',how_ok:'OK',
 kr_ok:'Identity verified',kr_ok_s:'Next, build your job profile so employers can find you.',kr_next:'Build my job profile',
 kr_photo:'We need a new photo',kr_photo_s:'Your KTP photo is not clear, or it does not match the number. Check the number and take the photo again in good light.',kr_left:'{n} tries left',kr_left1:'1 try left',kr_again:'Try again',
 kr_wait:'We’re still checking',kr_wait_s:'Naya is reviewing your ID. We’ll send you a notification when it’s done.',kr_wait_n:'You can look at jobs now. You can apply once your ID is verified.',
 kr_age:'You must be 18 or older',kr_age_s:'You must be 18 or older to apply for overseas jobs. You can verify again from {d}.',
 kr_used:'This KTP is already used',kr_used_s:'Another Naya account uses this KTP. Contact Naya Admin.'},
id:{reg_used:'Email ini sudah punya akun. Silakan masuk.',pf_me:'Profil saya',pf_money:'Uang saya',pf_acct:'Akun',pf_det:'Data pribadi',pf_det_s:'Nama, tanggal lahir, KTP',pf_det_n:'Diisi dari KTP setelah Anda verifikasi.',pf_det_p:'Dari KTP Anda. Untuk mengubahnya, hubungi Admin Naya.',d_name:'Nama lengkap',d_dob:'Tanggal lahir',
 pf_job:'Profil kerja',pf_job_s:'Keterampilan, pengalaman, negara',pf_job_0:'Belum dimulai',pf_work:'Pekerjaan saya',d_job:'Pekerjaan',d_to:'Negara',emp:'Pemberi kerja',agency:'Agensi',contract:'Kontrak',
 sal_t:'Rekening gaji',sal_0:'Tambahkan hanya jika pemberi kerja membayar Anda lewat Naya.',sal_p:'Rekening Anda sendiri di {c}. Tambahkan hanya jika pemberi kerja membayar Anda lewat Naya.',home_t:'Rekening kirim uang',home_0:'Diperlukan untuk mengirim uang ke rumah.',home_p:'Rekening di {c} yang menerima uang kiriman Anda.',
 own_q:'Rekening siapa ini?',own_me:'Milik saya',own_fam:'Keluarga saya',bk:'Bank',bk_w:'Bank atau e-wallet',bk_no:'Nomor rekening',bk_nm:'Nama pemilik rekening',bk_nm_s:'Harus sama dengan nama di KTP Anda.',bk_nm_f:'Sama dengan data di bank.',rel_q:'Siapa orang ini?',rel:'Ibu|Ayah|Suami atau istri|Anak|Kakak atau adik|Lainnya',ac_cons:'Saya setuju Naya membagikan rekening ini kepada mitra pembayaran berizin, hanya untuk pembayaran saya.',e_no:'Masukkan nomor rekening yang benar.',e_nm:'Masukkan nama pemilik rekening.',e_cons:'Centang kotak untuk melanjutkan.',ac_now:'Rekening sekarang',
 pf_login:'Login dan kata sandi',lg_g:'Anda masuk dengan Google. Tidak ada kata sandi Naya.',pf_priv:'Privasi',pf_priv_s:'Yang Anda setujui',priv_p:'Yang Anda setujui, dan data Anda.',priv_id:'Verifikasi identitas',priv_on:'Anda setuju pada {d} bahwa Naya boleh memakai KTP dan selfie Anda.',priv_was:'Anda setuju Naya boleh memakai KTP dan selfie Anda.',priv_no:'Belum ada. Kami akan bertanya saat Anda verifikasi identitas.',priv_wd:'Tarik persetujuan saya',priv_pol:'Kebijakan Privasi',priv_del:'Hapus akun saya',
 pf_about:'Tentang Naya',pf_about_s:'Ketentuan, kebijakan privasi',ab_terms:'Ketentuan',pf_photo:'Ganti foto',soon:'{x}: segera hadir',help:'Bantuan',logout:'Keluar',cf_out:'Keluar dari Naya?',nv_pill:'Belum diverifikasi',login_m:'Cara masuk',change:'Ubah',save:'Simpan',saved:'Tersimpan',
 chpw:'Ubah kata sandi',cur_pw:'Kata sandi sekarang',bad_cur:'Kata sandi sekarang salah.',pw_ok:'Kata sandi diubah',
 phs_t:'Nomor telepon',ph_main:'Utama',ph_v:'Terverifikasi',ph_nv:'Belum diverifikasi',ph_add:'Tambah nomor telepon',ph_add_s:'Tambahkan nomor baru, misalnya saat Anda pindah ke negara lain.',ph_det:'Nomor telepon',ph_main_s:'Naya memakai nomor Utama untuk menghubungi Anda.',ph_verify:'Verifikasi',ph_mk:'Jadikan utama',ph_rm:'Hapus',ph_rm_q:'Hapus nomor ini?',ph_rm_ok:'Nomor dihapus',ph_main_ok:'Nomor utama diubah',ph_ok:'Nomor terverifikasi',ph_vt:'Verifikasi nomor Anda',ph_vs_wa:'Kami mengirim kode 6 digit lewat WhatsApp ke',ph_vs_sms:'Kami mengirim kode 6 digit lewat SMS ke',ph_by_sms:'Kirim lewat SMS saja',ph_by_wa:'Kirim lewat WhatsApp saja',ph_sent_wa:'Kode dikirim lewat WhatsApp.',ph_sms_s:'Kode dikirim lewat SMS.',ph_resent_wa:'Kode baru dikirim lewat WhatsApp. Kode lama tidak berlaku lagi.',ph_resent_sms:'Kode baru dikirim lewat SMS. Kode lama tidak berlaku lagi.',ph_save:'Simpan',ph_added_t:'Nomor ditambahkan',ph_added_s:'Verifikasi sekarang, atau nanti di Profil.',ph_vnow:'Verifikasi sekarang',ph_later_b:'Nanti',
 fill_id:'Isi KTP demo',lang:'Bahasa',back:'Kembali',welcome_t:'Bekerja dengan tenang, bangun masa depan lebih cerah.',welcome_s:'Aplikasi tepercaya untuk pekerja migran Indonesia.',ben1:'Temukan pekerjaan di luar negeri yang cocok untuk Anda',ben2:'Kirim uang ke rumah lewat mitra berizin',ben3:'Naya Shield: perlindungan gaji',
 g_cont:'Lanjutkan dengan Google',em_signup:'Daftar dengan email',have2:'Saya sudah punya akun',step:'Langkah {n} dari 3',create:'Buat akun',reg_s:'Buat akun dengan email dan kata sandi.',email:'Alamat email',password:'Kata sandi',cont:'Lanjutkan',
 otp_t:'Cek email Anda',otp_s:'Kami mengirim kode 6 digit ke',code:'Kode 6 digit',bad_otp:'Kode salah. Coba 123456.',fill:'Isi kode demo',verify:'Verifikasi',resend_q:'Belum menerima kode?',resend:'Kirim ulang kode',resent_a:'Kode baru dikirim ke ',resent_b:'. Kode lama tidak berlaku lagi.',
 last_step:'Langkah terakhir',ph_t:'Tambahkan nomor telepon',ph_s2:'Kami memakainya untuk menghubungi Anda soal pekerjaan dan wawancara.',ph_cc:'Kode negara',ph_no:'Nomor telepon',ph_later:'Nomor ini bisa diverifikasi nanti di Profil.',ph_cont:'Lanjutkan',ph_bad:'Masukkan nomor telepon yang benar.',ph_used:'Nomor ini dipakai akun lain. Gunakan nomor lain.',ph_dup_own:'Nomor ini sudah Anda tambahkan.',
 cr_t:'Akun berhasil dibuat!',cr_s:'Selamat datang di NAYA,',cr_next:'Langkah berikutnya',cr_1t:'Verifikasi identitas Anda',cr_1s:'Sekitar 2 menit. Siapkan KTP dan selfie.',cr_2t:'Buat profil kerja',cr_2s:'Dipakai pemberi kerja untuk mencocokkan Anda dengan pekerjaan.',cr_3t:'Cari kerja di luar negeri',cr_3s:'Lihat % kecocokan Anda dan lamar.',cr_later:'Nanti saja',
 login_t:'Masuk',login:'Masuk',g_or:'atau',bad_login:'Email atau kata sandi salah.',forgot:'Lupa kata sandi?',g_help:'Tidak bisa masuk dengan Google?',g_pick:'Pilih akun',g_to:'untuk melanjutkan ke NAYA',g_other:'Gunakan akun lain',
 gh_t:'Tidak bisa masuk dengan Google?',gh_1:'Coba Pemulihan Akun Google dulu.',gh_btn:'Buka Pemulihan Akun Google',gh_2:'Masih tidak bisa masuk? Kirim email ke Bantuan NAYA dari aplikasi email Anda:',gh_3:'Tulis email Google yang Anda pakai untuk NAYA dan penjelasan singkat masalahnya.',gh_4:'Tim Bantuan memeriksa bahwa akun itu milik Anda, lalu mengirim tautan reset sekali pakai. Buka tautannya, buat kata sandi NAYA, lalu masuk dengan email.',
 fp_t:'Lupa kata sandi',fp_s:'Masukkan email yang Anda pakai untuk NAYA. Kami akan mengirim tautan reset.',fp_none:'Tidak ada akun NAYA dengan email ini.',fp_send:'Kirim tautan reset',rs_sent_t:'Cek email Anda',rs_sent_s:'Kami mengirim tautan reset ke',rs_open:'Buka tautan reset (demo)',rs_t:'Buat kata sandi baru',rs_new:'Kata sandi baru',rs_conf:'Ulangi kata sandi baru',rs_save:'Simpan kata sandi',rs_short:'Gunakan minimal 8 karakter.',rs_match:'Kata sandi tidak sama.',rs_ok:'Kata sandi diperbarui. Silakan masuk.',
 kyc_t:'Verifikasi identitas Anda',kyc_s:'Cukup sekali. Setelah ini Anda bisa melamar pekerjaan.',psn:'Nomor KTP (NIK)',idphoto:'Foto KTP Anda',upload:'Unggah foto',uploaded:'Sudah diunggah',selfie:'Ambil selfie',selfie_s:'Lihat lurus ke kamera di tempat yang terang.',selfie_ok:'Wajah cocok',cam:'Buka kamera',kyc_go:'Verifikasi saya',cft:'Mohon konfirmasi',cf_kyc:'Kirim KTP dan selfie Anda untuk verifikasi?',secure:'Data Anda dienkripsi dan hanya dipakai untuk memverifikasi Anda.',checking:'Memeriksa identitas Anda…',wait:'Hanya beberapa detik.',home_go:'Ke beranda',
 nv_t:'Akun belum diverifikasi',nv_s:'Verifikasi identitas Anda dulu. Setelah itu Anda bisa melamar pekerjaan.',nv_banner:'Cukup sekali, sekitar 2 menit. Setelah itu Anda bisa melamar pekerjaan.',nv_go:'Verifikasi sekarang',nv_later:'Nanti',
 nik_bad:'Masukkan 16 digit NIK di KTP Anda.',cons:'Saya setuju Naya memakai <b>KTP dan selfie</b> saya untuk memverifikasi identitas saya.',cons_how:'Cara kami memakainya',
 how_t:'Cara kami memakai KTP dan selfie Anda',how_1:'Yang kami kumpulkan',how_1s:'NIK, foto KTP, dan selfie Anda.',how_2:'Tujuannya',how_2s:'Memastikan KTP itu milik Anda dan usia Anda minimal 18 tahun.',how_3:'Berapa lama disimpan',how_3s:'Selama akun Anda aktif, dan paling lama 7 tahun sesudahnya.',how_4:'Hak Anda',how_4s:'Lihat, perbaiki, atau tarik persetujuan di Profil → Privasi.',how_ok:'OK',
 kr_ok:'Identitas terverifikasi',kr_ok_s:'Berikutnya, buat profil kerja agar pemberi kerja bisa menemukan Anda.',kr_next:'Buat profil kerja',
 kr_photo:'Kami perlu foto baru',kr_photo_s:'Foto KTP tidak jelas, atau tidak cocok dengan nomornya. Periksa nomornya dan ambil ulang foto di tempat yang terang.',kr_left:'Sisa {n} kali percobaan',kr_left1:'Sisa 1 kali percobaan',kr_again:'Coba lagi',
 kr_wait:'Masih kami periksa',kr_wait_s:'Naya sedang meninjau identitas Anda. Kami akan mengirim notifikasi jika sudah selesai.',kr_wait_n:'Anda bisa melihat pekerjaan sekarang. Anda bisa melamar setelah identitas terverifikasi.',
 kr_age:'Usia minimal 18 tahun',kr_age_s:'Anda harus berusia minimal 18 tahun untuk melamar pekerjaan di luar negeri. Anda bisa verifikasi lagi mulai {d}.',
 kr_used:'KTP ini sudah dipakai',kr_used_s:'Akun Naya lain memakai KTP ini. Hubungi Admin Naya.'}}};
Object.assign(APP.ID.tx.id,JP_ID);
/* Run a shared worker app function on the IND state, then put the PH state back. A render asked for inside waits until after. */
let indIn=0,indRe=0;
function inInd(f){if(indIn)return f();const s=indS(),ph=[S.appS,S.users,S.lang],me=S;indIn=1;appCtry='ID';[S.appS,S.users,S.lang]=[s.appS,s.users,s.lang];
  try{return f()}finally{[s.appS,s.users,s.lang]=[S.appS,S.users,S.lang];[me.appS,me.users,me.lang]=ph;appCtry='PH';indIn=0;if(indRe){indRe=0;render()}}}
{const r=render;render=function(){if(indIn){indRe=1;return}r()}}
/* A page reload in the middle of a check: go back one step */
{const a=S.ind&&S.ind.appS;if(a){if(a.stage==='checking')a.stage='kyc';if(a.kyc&&a.kyc.selfie==='busy')a.kyc.selfie=null}}

/* ---------- ID check for Indonesia (KTP) ----------
   NIK = 16 digits: 6 area, 6 birth date DDMMYY (women: day + 40), 4 serial. */
function nikDob(n){n=String(n||'').replace(/\D/g,'');if(n.length!==16)return null;let d=+n.slice(6,8),m=+n.slice(8,10),y=+n.slice(10,12);if(d>40)d-=40;y+=y>+S.date.slice(2,4)?1900:2000;
  const x=new Date(Date.UTC(y,m-1,d));return x.getUTCMonth()===m-1&&x.getUTCDate()===d?x.toISOString().slice(0,10):null}
const plus18=d=>{const x=D(d);x.setUTCFullYear(x.getUTCFullYear()+18);return x.toISOString().slice(0,10)};
const KYC_TRIES=3;
const IND_KTP={ok:['3204055205980002','Rina’s KTP','Born 1998 · passes'],age:['3204055501090001','KTP of a 17-year-old','Born 15 Jan 2009 · stopped'],bad:['3204055205980003','Photo not clear','3 tries, then Naya Admin'],used:['3301055503960001','KTP already used','Same KTP as Siti’s account']};
function indCheck(){const a=S.appS,k=a.kyc;k.psn=val('kp');if(!nikDob(k.psn)){k.err='nik_bad';return}k.err=0;a.stage='checking';render();
  setTimeout(()=>{inInd(()=>{const a=S.appS;if(a.stage!=='checking')return;const u=S.users[a.email],n=a.kyc.psn.replace(/\D/g,''),from=plus18(nikDob(n));a.stage='result';
    u.consent={v:1,at:nowTs()};
    if(Object.entries(S.users).some(([e,x])=>e!==a.email&&x.psn===n))a.res='used';
    else if(n===IND_KTP.bad[0]){u.tries=(u.tries||0)+1;a.left=KYC_TRIES-u.tries;if(a.left>0){a.res='photo'}else{a.res='wait';u.st='wait'}}
    else if(from>S.date){a.res='age';a.d=fmt(from);u.st='age';u.from=from}
    else{a.res='ok';indVer(u,n)}
    a.kyc=a.res==='photo'?{psn:a.kyc.psn,ok:a.kyc.ok}:{}});render()},1600);return false}
const indVer=(u,n)=>{u.kyc=true;u.psn=n;u.name='Rina Wulandari';u.st=null};

/* ---------- demo shortcuts beside the phone ---------- */
const indU=()=>indS().users[indS().appS.email];
function indOpen(w){const s=indS();s.appS={stage:'home',email:IND_MAIL[w],tab:'home'}}
function indNew(stage){const s=indS(),e=APP.ID.email;delete s.users[e];if(stage==='welcome'){s.appS={stage:'welcome',tab:'home'};return}
  s.users[e]={pass:'demo1234',google:false,kyc:false,phones:[{n:'+62 812 3456 7890',v:false,main:true}]};s.appS={stage:'kyc',email:e,tab:'home',kyc:{}};if(stage==='jobp'){indVer(s.users[e],IND_KTP.ok[0]);s.appS.stage='job';s.appS.jp={n:1}}}
function indKtp(k){const s=indS(),u=indU();if(!u||u.kyc||u.st)indNew('kyc');const a=s.appS;a.stage='kyc';a.unv=false;a.kyc=Object.assign({ok:a.kyc&&a.kyc.ok},{psn:IND_KTP[k][0],id:'ktp.jpg',selfie:true})}
function indApprove(){const u=indU();if(u&&u.st==='wait'){indVer(u,IND_KTP.ok[0]);indS().appS.stage='home';toast('Naya Admin approved the ID')}}
function indApply(){const u=indU(),a=indS().appS;if(u&&a.stage==='home'&&(!u.kyc||!inInd(()=>jpDone(u)))){a.unv=true;a.tab='home'}else toast('Apply for a job: coming next')}

/* Match (demo). P3MI yes or no comes after the match. The "no P3MI" checklist waits for the lawyer: do not build it for real users yet. */
function indMatch(k){const u=indU(),a=indS().appS;if(!u||!u.kyc||!inInd(()=>jpDone(u))){toast('Finish the job profile first');return}u.mt={p3:k==='p3'?'P3MI A':'',ck:{}};inInd(()=>A.jpMt())}
function indCheckP(){const u=indU();if(!u||!u.mt||!u.mt.p3)return;const p=inInd(()=>jpOf(u));[...Object.values(p.ct),...p.edu.filter(x=>x.file)].forEach(x=>{if(x&&x!=='n'&&!(x.exp&&x.exp<S.date)){x.by=u.mt.p3;x.at=S.date}});inInd(()=>A.jpMt());toast(u.mt.p3+' checked the papers')}

/* ---------- small helpers ---------- */
const iSoon=n=>`data-act="indSoon" data-k="${esc(n)}"`;
const iChev=`<span class="ichev">${iSvg('back')}</span>`;
const iPhoto=k=>!IND_EMP[k][1]?`<span class="aic" style="width:48px;height:48px">${jpI('building-2')}</span>`:`<img class="iph ${IND_EMP[k][2]?'logo':''}" src="img/ind/${IND_EMP[k][1]}" alt="">`;
const iBar=p=>`<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><span style="width:${p}%"></span></div>`;
const iSec=(t,k,l)=>`<div class="sech"><h3>${t}</h3>${k?`<button class="link sm" ${iSoon(k)}>${l||'See all'}</button>`:''}</div>`;
const iJobs=n=>`${n} ${n===1?'job':'jobs'}`;

/* New worker: sample jobs follow the kind of work she picked. Pay is sample data. */
const indNewJobs=u=>{const p=u.jp&&jpOf(u),pro=p&&p.kind==='pro',l=!p?[]:pro?p.titles:p.kind==='skill'?p.jobs.map(j=>JP_JOB[j][0]):[];return l.length?l.slice(0,3).map((x,i)=>['co',esc(x),pro?'SGD 6,500/mo':'SGD 1,600/mo','Singapore',[94,88,84][i]]):IND_WORKERS.siti.jobs};

/* ---------- Home ---------- */
function indInterview(w){const v=w.interview;if(!v||S.date>v.on)return '';const now=S.date===v.on;
  return `<div class="acard"><div class="row sp" style="margin-bottom:12px"><h3>Upcoming interview</h3><span class="pill ${now?'red':'blue'}">${now?'Starts in 10 min':fmt(v.on)}</span></div>
  <div class="ahd">${iPhoto(v.emp)}<div style="flex:1"><h3>${IND_EMP[v.emp][0]}</h3><span class="sm mut">${v.job} · Video interview</span></div></div>
  <p class="note">${fmt(v.on)} · ${v.at}</p><button class="abtn go" ${iSoon('Interview')}>${iSvg('video')}Join now</button></div>`}
/* Shown only after she has saved, applied, been invited or got an offer */
function indMyJobs(w){return !w.my.some(x=>x)?'':`${iSec('My Jobs','My Jobs','View all')}<div class="qa q4">${[['bookmark','Saved',''],['file','Applied','green'],['cal','Invited','amber'],['award','Offered','']].map(([i,l,c],k)=>`<button ${iSoon(l+' jobs')}><span class="aic ${c}">${iSvg(i)}${k===2&&w.my[k]?'<i class="dot"></i>':''}</span><span class="cap"><b>${w.my[k]}</b>${l}</span></button>`).join('')}</div>`}
/* Match label: solid green from 90%, light green below */
const iMatch=m=>`<span class="pill green ${m>=90?'top':''}">${m}% match</span>`;
function indJobs(w){return `${iSec('Career Opportunities','Jobs')}<div class="acard boxes">${w.jobs.map(([e,t,p,c,m])=>`<button class="ibox" ${iSoon('Job details')}>${iPhoto(e)}<span class="m"><span class="row">${iMatch(m)}<span class="up">${p}</span></span><b>${t}</b><span class="tx">${IND_EMP[e][0]} · ${c}</span></span>${iChev}</button>`).join('')}</div>`}
function indExplore(){const by=indS().by;
  return `${iSec('Explore by',by==='countries'?'All countries':'All employers')}<div class="lang" role="group" aria-label="Explore by" style="align-self:flex-start;width:max-content">${[['countries','Countries'],['employers','Employers']].map(([k,l])=>`<button class="${by===k?'on':''}" aria-pressed="${by===k}" data-act="indBy" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="pcs">${by==='countries'?IND_COUNTRIES.map(([c,n,k])=>`<button class="pc" ${iSoon('Jobs in '+c)}><img class="pic" src="img/ind/city-${k}.svg" alt=""><img class="flag" src="img/ind/flag-${k}.svg" alt=""><span class="in"><b>${c}</b><span class="tx"><span class="up">${iJobs(n)}</span></span></span></button>`).join(''):IND_EMPLOYERS.slice(0,4).map(([e,s,n])=>`<button class="pc" ${iSoon('Employer profile')}><img class="pic ${IND_EMP[e][2]?'logo':''}" src="img/ind/${IND_EMP[e][1]}" alt=""><span class="in"><b>${IND_EMP[e][0]}</b><span class="tx"><span class="up">${iJobs(n)}</span> · Score ${s}</span></span></button>`).join('')}</div>`}
function indReady(){const part=(i,t,s,d,n,x)=>`<div class="acard pad"><div class="ahd"><span class="aic">${iSvg(i)}</span><div style="flex:1"><h3>${t}</h3><span class="sm mut">${s}</span></div></div>${iBar(Math.round(d/n*100))}<div class="row sp sm mut" style="margin-top:8px"><span>${x}</span><b style="color:var(--blue)">${d}/${n} steps done</b></div></div>`;
  return `${iSec('Your Journey to Singapore')}<div class="acard pad"><div class="row sp" style="margin-bottom:12px"><h3>You’re hired!</h3><span class="pill green">Deposit paid</span></div>
  <div class="ahd">${iPhoto('lim')}<div style="flex:1"><h3>Lim Family</h3><span class="sm mut">Driver (Family)<br>Bandung, Indonesia → Singapore</span></div></div>
  <div class="chips"><div class="chip"><span class="k">Steps left</span><b>5</b></div><div class="chip"><span class="k">Steps confirmed</span><b>4/9</b></div></div>${iBar(44)}<p class="sm" style="margin-top:8px">Step 5: <b>Work permit application (IPA)</b></p></div>
  ${iSec('Tracking Process','Deployment tracker','View all')}${part('bldg','Origin · Indonesia','P3MI · BP2MI / KP2MI',4,6,'Starting soon')}${part('globe','Destination · Singapore','EA · Ministry of Manpower',0,3,'Now: <b style="color:var(--ink)">Work permit application (IPA)</b>')}
  <button class="abtn" ${iSoon('Deployment tracker')}>See what’s needed at each step</button>`}
/* Working overseas: "My work" takes the place of My Jobs. The first day question stays until she says yes. */
const indNextPay=d=>{const n=D(S.date),x=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth()+(n.getUTCDate()>d?1:0),d));return x.toISOString().slice(0,10)};
const indDays=(a,b)=>Math.round((D(b)-D(a))/864e5),inDays=n=>n===0?'Today':n===1?'Tomorrow':n+' days';
function indLeft(end){const a=D(S.date),b=D(end);b.setUTCDate(b.getUTCDate()+1);if(b<=a)return 'Ended';const m=(b.getUTCFullYear()-a.getUTCFullYear())*12+b.getUTCMonth()-a.getUTCMonth()-(b.getUTCDate()<a.getUTCDate()?1:0);return m>1?m+' months':m===1?'1 month':(n=>n===1?'Last day':n+' days')(indDays(S.date,end)+1)}
function indFirst(k){const j=IND_WORKERS[k].work,a=(indS().first||{})[k];if(S.date<j.start||S.date>j.end||a==='yes'||a===S.date||j.started)return '';
  return `<div class="acard"><div class="row sp" style="margin-bottom:12px"><h3>Your first day</h3><span class="pill blue">${S.date===j.start?'Today':fmt(j.start)}</span></div>${indEmp(j)}<p class="b" style="margin-top:4px">${S.date===j.start?'Did you start work today?':'Have you started work?'}</p><div class="yn"><button class="abtn" data-act="indFirst" data-k="yes">Yes, I started</button><button class="abtn sec" data-act="indFirst" data-k="no">Not yet</button></div></div>`}
const indEmp=j=>`<div class="ahd">${iPhoto(j.emp)}<div style="flex:1"><h3>${IND_EMP[j.emp][0]}</h3><span class="sm mut">${j.job} · ${j.to}</span></div></div>`;
function indWorking(k){const j=IND_WORKERS[k].work,p=indNextPay(j.pay),chip=(a,b,c)=>`<div class="chip"><span class="k">${a}</span><b>${b}</b><span class="k">${c}</span></div>`,row=(i,c,t,s,x)=>`<div class="mrow"><span class="aic ${c}">${iSvg(i)}</span><div class="m"><b>${t}</b><span>${s}</span></div>${x}</div>`,call=n=>`<button class="btn s" ${iSoon('Call '+n)} aria-label="Call ${n}">Call</button>`;
  return `${indFirst(k)}${iSec('My work')}<div class="acard pad">${indEmp(j)}<div class="chips">${chip('Next payday',fmt(p).replace(/ \d{4}$/,''),inDays(indDays(S.date,p)))}${chip('Contract left',indLeft(j.end),'Until '+fmt(j.end))}</div></div>
  <div class="acard wmore"><button class="mrow" ${iSoon('My contract')}><span class="aic">${iSvg('file')}</span><span class="m"><b>My contract</b><span>Salary, rest days, end date</span></span>${iChev}</button>${row('bldg','green','My agency in '+j.to,'Ask about work or my permit',call('my agency in '+j.to))}${row('bldg','amber','My agency in Indonesia','Ask about going home',call('my agency in Indonesia'))}</div>`}
/* Job Score badge in the header: the ring fills with the score out of 1000 */
const indScore=n=>`<button class="iscore" ${iSoon('Job Score')} aria-label="Job Score ${n} of 1000"><span class="rg"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle class="v" cx="18" cy="18" r="15" stroke-dasharray="${(n/1000*94.25).toFixed(1)} 94.25"/></svg><i>${iSvg('brief')}</i></span><span class="tx"><small>Job Score</small><b>${n}<em>/1000</em></b></span></button>`;
/* New account: the same Home. A card on top says what is missing before she can apply. */
const indCan=u=>u.st==='age'&&S.date>=u.from;
function indUnv(u){const c=(i,x,h,s,b='')=>`<div class="acard"><div class="ahd" style="align-items:flex-start"><span class="aic ${x}">${iSvg(i)}</span><div style="flex:1"><h3>${h}</h3><span class="sm mut">${s}</span></div></div>${b}</div>`;const go=`<button class="abtn" data-act="appStage" data-k="kyc">${t('nv_go')}</button>`;
  if(u.kyc||(!u.st&&jpNext(u))){const n=jpNext(u);return n?c('acc','',t('cr_2t'),jpBegun(u)?t('jp_left',{n}):t('cr_2s'),`<button class="abtn" data-act="jpStart">${t(jpBegun(u)?'jp_cont':'kr_next')}</button>`):''}
  if(u.st==='wait')return c('clock','amber',t('kr_wait'),t('kr_wait_n'));
  if(u.st==='age'&&!indCan(u))return c('cal','amber',t('kr_age'),t('kr_age_s',{d:fmt(u.from)}));
  return c('id','amber',t('cr_1t'),t('nv_banner'),go)}
function indSheet(u){if(u.kyc)return `<div class="shbg" data-act="unvClose"><div class="acard" data-act="noop"><div class="aic" style="margin-bottom:12px">${iSvg('acc')}</div><h2>${t('cr_2t')}</h2><p class="sub2">${t('jp_need')}</p><button class="abtn" data-act="jpStart">${t(jpBegun(u)?'jp_cont':'kr_next')}</button><button class="abtn ghost" data-act="unvClose">${t('nv_later')}</button></div></div>`;if(!u.st||indCan(u))return unvSheet();const k=u.st==='wait'?['clock','kr_wait','kr_wait_n']:['cal','kr_age','kr_age_s'];
  return `<div class="shbg" data-act="unvClose"><div class="acard" data-act="noop"><div class="aic amber" style="margin-bottom:12px">${iSvg(k[0])}</div><h2>${t(k[1])}</h2><p class="sub2">${t(k[2],{d:u.from?fmt(u.from):''})}</p><button class="abtn" data-act="unvClose">${t('how_ok')}</button></div></div>`}
function indHome(){const u=indU(),nw=!u.w,w=nw?{...IND_WORKERS.siti,name:u.name||'',hello:'Welcome',jobs:indNewJobs(u)}:IND_WORKERS[u.w],em=indS().appS.email,f=(w.name||em.split(/[@.]/)[0].replace(/^./,c=>c.toUpperCase())).split(' ');
  return `<div class="apphd"><div class="who2"><span class="av">${f[0][0]+(f[1]||'').slice(0,1)}</span><div><small>${w.hello}</small><b>Hi, ${f[0]}</b></div></div><div style="display:flex;gap:8px;align-items:center">${nw?'':indScore(w.score)}<button class="ibtn" ${iSoon('Notifications')} aria-label="Notifications">${iSvg('bell')}<i class="d"></i></button></div></div>
  ${u.mt?`<div class="acard act"><h3>You matched!</h3><p class="sm mut">${u.mt.p3?u.mt.p3+' will help you with your papers.':'See the steps before you go.'}</p><button class="abtn go" data-act="jpMt">See my new job</button></div>`:''}${nw?indUnv(u)+indJobs(w)+indExplore():w.mode==='working'?indWorking(u.w):w.mode==='ready'?indReady():indInterview(w)+indJobs(w)+indMyJobs(w)+indExplore()}
  <p class="sm mut idisc">Naya operates as a technology aggregator. All financial and employment services are provided by licensed third-party partners.</p>`}

/* ---------- page: phone and sample workers ---------- */
/* Shared screens drawn from here need the worker app icon set, as appScreen() does */
const indIcons=f=>{const k={...ICON};Object.assign(ICON,IND_ICON);try{return f()}finally{Object.assign(ICON,k)}};
function workerIndView(){const s=indS(),a=s.appS,home=a.stage==='home'&&indU(),u=indU(),cur=home&&u.w;
  if(a.stage==='home'&&!u)a.stage='welcome';
  /* Home texts are English for now, so the parts from the shared screens are shown in English too */
  const nav=n=>`<nav class="tabs ind">${[['home','Home'],['wallet','Money'],['brief','Jobs'],['buoy','Safety'],['acc','Profile']].map(([i,l],k)=>`<button class="${k===n?'on':''}" ${k===4?'data-act="appTab" data-k="acc"':k?iSoon(l):n?'data-act="appTab" data-k="home"':'data-act="indTop"'}><i>${iSvg(i)}</i>${l}</button>`).join('')}</nav>`;
  const scr=home&&a.tab==='acc'?inInd(()=>indIcons(()=>pfTab(a.email,nav(4)).replace('<div class="scr">','<div class="scr ind wind">'))):home?`<div class="scr ind wind">${(()=>{const l=s.lang;s.lang='en';try{return inInd(indHome)}finally{s.lang=l}})()}</div>
  <button class="ichat" ${iSoon('Naya chat')} aria-label="Chat with Naya"><img src="${MARK}" alt=""><i></i></button>
  ${nav(0)}${a.unv?(()=>{const l=s.lang;s.lang='en';try{return inInd(()=>`<div class="ind">${indSheet(u)}</div>`)}finally{s.lang=l}})():''}`:inInd(appScreen);
  const row=(b,m,x)=>`<div class="idrow"><span><b class="sm">${b}</b><br><span class="sm mut">${m}</span></span>${x}</div>`,go=(k,v,l)=>`<button class="btn s" data-act="${k}" data-k="${v}">${l}</button>`;
  const nw=u&&!u.w;
  return `<div class="wa"><div class="phone"><div class="notch"><span>9:41</span><span>${fmt(S.date)}</span></div>${scr}</div>
  <div class="helper"><div class="card"><h2>Worker App IND</h2><p class="sm mut" style="margin-top:4px">What an Indonesian worker sees. Home changes with the worker’s stage. Sign up has Indonesian / English at the top.</p></div>
  <div class="card"><h3>Sample workers</h3>${Object.entries(IND_WORKERS).map(([k,w])=>row(w.name,w.note,k===cur?pill('Open now','blue'):go('indAs',k,'Open'))).join('')}<button class="btn s" style="margin-top:10px" data-act="appOut">Back to welcome screen</button></div>
  <div class="card"><h3>New worker: Rina</h3><p class="sm mut" style="margin:2px 0 6px">Sign up, then pick a KTP to see each result. The number, photo and selfie fill in.</p>${row('Sign up from the start','Email, code, phone number',go('indNew','welcome','Start'))}${row('Job profile','Already verified, 6 steps',go('indNew','jobp','Start'))}${Object.entries(IND_KTP).map(([k,x])=>row(x[1],x[2],go('indKtp',k,'Use'))).join('')}
  ${nw&&home?row('She taps Apply on a job',!u.kyc?'Not verified: she is asked to verify first':inInd(()=>jpDone(u))?'Ready: she can apply':'Job profile not finished: she is asked to finish it first',go('indApply','','Try')):''}${home&&u.kyc&&!(u.w&&IND_WORKERS[u.w].work)?row('She matched. P3MI is needed','P3MI A helps her',go('indMatch','p3','Show'))+(u.mt&&u.mt.p3?row('P3MI A checks her papers','Unverified becomes Verified',go('indCheckP','','Check')):'')+row('She matched. No P3MI','Own checklist. Not decided yet, waits for the lawyer',go('indMatch','self','Show')):''}${nw&&u.st==='wait'?row('Naya Admin reviews the ID','After 3 tries',go('indApprove','','Approve')):''}</div></div></div>`}

/* ---------- guide (same Guide button, IND steps) ---------- */
const IND_GUIDE=[['New worker signs up','Rina · Email, code, phone number','welcome','indNew'],['Worker verifies her identity','Rina · KTP, selfie and consent','kyc','indNew'],['Worker builds her job profile','Rina · 6 short steps','jobp','indNew'],['Worker looks for a job','Siti · Home with matched jobs','siti'],['Worker has an interview','Dewi · Upcoming interview on Home','dewi'],['Worker gets ready to leave','Bambang · Step 5 of 9','bambang'],['Worker starts her first day','Yuni · Did you start work today?','yuni'],['Worker is working overseas','Melati · My work, contract and agencies','melati']];
function indGuide(){return `<div class="guide" role="complementary"><div class="gh"><div><h2>Demo guide · IND</h2><p class="sm mut">Sign up, then Home at each stage. More steps come as the screens are moved.</p></div><button class="x" data-act="guide" aria-label="Close guide">×</button></div>
<ol>${IND_GUIDE.map(g=>`<li><div><b>${g[0]}</b><span>${g[1]}</span></div><button class="btn s" data-act="${g[3]||'indAs'}" data-k="${g[2]}">Go</button></li>`).join('')}</ol></div>`}
const indUp=()=>setTimeout(()=>{const x=document.querySelector('.scr');if(x)x.scrollTop=0});
