import React from 'react';

function PageFrame({ children, headerAr, headerRo, pageNum, bannerAr, bannerRo, note, hasBismillah, isEndPage }) {
  return (
    <article className="w-full max-w-2xl min-h-[860px] bg-[#fffdfa] text-stone-900 shadow-2xl rounded-sm p-4 sm:p-6 flex flex-col justify-between border-2 border-stone-800 my-6 mx-auto">
      <div className="border border-stone-800 p-1 flex-1 flex flex-col justify-between">
        <div className="border border-stone-800 p-3 sm:p-5 flex-1 flex flex-col justify-between">
          {headerAr && (
            <header className="flex justify-between items-center border-b border-stone-400 pb-2 mb-3 text-xs font-semibold text-stone-700">
              <span className="font-arabic text-sm text-stone-900 dir-rtl font-bold">{headerAr}</span>
              <span className="font-cinzel text-sm text-stone-900 font-bold">{pageNum}</span>
              <span className="font-arabic text-base text-stone-900 dir-rtl">دَلَائِلُ الْخَيْرَاتِ</span>
            </header>
          )}
          {bannerAr && (
            <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1.5 px-6 mb-4 bg-amber-50/60 max-w-md">
              <h2 className="font-arabic text-2xl font-bold text-emerald-950">{bannerAr}</h2>
              <p className="text-[11px] font-cinzel font-bold text-amber-900 tracking-wider uppercase">{bannerRo}</p>
            </div>
          )}
          {hasBismillah && (
            <div className="border-b border-stone-800 pb-2 mb-3 text-center">
              <div className="font-arabic text-2xl font-bold text-stone-950 dir-rtl">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</div>
              <div className="text-[11.5px] text-stone-600 mt-0.5">Allah ke naam se shuru jo be-hadd meherban nihayat reham karne wala hai.</div>
            </div>
          )}
          {note && (
            <div className="text-center text-xs font-semibold text-amber-900 bg-amber-100/50 border border-amber-300 rounded py-1 px-3 mb-3">{note}</div>
          )}
          <div className="flex-1 flex flex-col justify-around">{children}</div>
          {isEndPage && (
            <div className="my-6 text-center">
              <div className="inline-block border-2 border-emerald-900/60 px-6 py-2 rounded-full bg-emerald-50/60 text-emerald-900 font-arabic text-2xl font-bold">بِحَمْدِ اللهِ تَمَّتْ</div>
              <p className="text-[11px] text-stone-600 font-cinzel mt-2 tracking-widest uppercase">Al-Hamdu Lillahi Rabbil 'Aalameen</p>
            </div>
          )}
          <footer className="flex justify-between items-center border-t border-stone-400 pt-2 mt-3 text-[11px] text-stone-600">
            <span>Dala'il al-Khayrat</span>
            <span className="font-cinzel text-xs font-bold text-stone-800">{headerRo || 'Mutarjam'}</span>
            <span>Al-Meezan Publishers</span>
          </footer>
        </div>
      </div>
    </article>
  );
}

function InterlinearRow({ ar, ro }) {
  return (
    <div className="border-b border-stone-800 pb-2.5 mb-2 text-center">
      <div className="font-arabic text-lg sm:text-xl font-bold text-stone-950 dir-rtl leading-loose">{ar}</div>
      <div className="text-xs sm:text-[12.5px] text-stone-700 leading-normal font-sans mt-0.5">{ro}</div>
    </div>
  );
}

export default function Part1() {

  return (
    <div className="min-h-screen bg-stone-950 text-stone-900 font-sans p-2 sm:p-6 flex flex-col items-center">
      {/* Font imports */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,700&family=Cinzel:wght@600;700&family=Scheherazade+New:wght@600;700&display=swap');
        .font-arabic { font-family: 'Amiri', 'Scheherazade New', serif; }
        .font-cinzel { font-family: 'Cinzel', serif; }
        .dir-rtl { direction: rtl; }
      `}</style>

      <main className="w-full flex flex-col items-center gap-10">
        
        {/* ================= PAGE 1: COVER ================= */}
        <article className="w-full max-w-2xl aspect-[1/1.58] bg-gradient-to-br from-[#dfbe80] via-[#cfa55b] to-[#a87c34] text-stone-950 shadow-2xl p-4 sm:p-6 border-2 border-stone-900 flex flex-col justify-between">
          <div className="border border-stone-900/80 p-6 h-full flex flex-col justify-between text-center">
            <div className="pt-8">
              <span className="inline-block border-b-2 border-stone-900 pb-0.5 font-cinzel font-bold tracking-widest text-sm uppercase">
                Mutarjam
              </span>
              <h1 className="font-arabic text-5xl sm:text-6xl font-bold tracking-wide mt-3 text-stone-950 drop-shadow-sm">
                دَلَائِلُ الْخَيْرَاتِ
              </h1>
              <p className="font-arabic text-base sm:text-lg font-bold text-stone-900 mt-3 dir-rtl">
                لِلْإِمَامِ مُحَمَّدِ بْنِ سُلَيْمَانَ بْنِ دَاوُدَ الْجَزُولِيِّ السَّمْلَالِيِّ الشَّاذُلِيِّ (۸۰۷ — ۸۷۰)
              </p>
            </div>

            <div className="my-6">
              <p className="text-xs font-semibold text-stone-800 uppercase tracking-wider">
                Tasheeh, Tarteeb wa Tazyeen
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-stone-950 mt-1">
                Mufti Saeed Abdul Razzaq
              </h2>
              <div className="text-xs sm:text-sm text-stone-900 font-medium leading-relaxed mt-2">
                <p>Fazil Jamia Farooqia</p>
                <p>Muttakhassis Jamia-tul-Uloom al-Islamiyyah</p>
                <p>Allama Banoori Town Karachi</p>
              </div>
            </div>

            <div className="pb-4 flex flex-col items-center">
              <div className="bg-[#0b1a17] text-[#f7e7c4] border border-emerald-900/50 py-2.5 px-6 rounded shadow-lg text-center min-w-[180px]">
                <div className="font-cinzel text-xs font-bold tracking-widest border-b border-amber-200/30 pb-1">
                  Al-Meezan Publishers
                </div>
                <div className="text-[10px] text-amber-200/80 pt-1 font-sans">
                  Karachi, Pakistan
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* ================= PAGE 2: INNER TITLE ================= */}
        <PageContainer pageNum="۲ (2)">
          <div className="text-center flex-1 flex flex-col justify-around py-10">
            <div>
              <h1 className="font-arabic text-5xl font-bold text-stone-950 mb-3">
                دَلَائِلُ الْخَيْرَاتِ
              </h1>
              <p className="font-arabic text-xl font-bold text-stone-800 dir-rtl">
                لِلشَّيْخِ مُحَمَّدِ بْنِ سُلَيْمَانَ الْجَزُولِيِّ رَحِمَهُ اللهُ
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-stone-600">
                Tasheeh wa Tarteeb
              </p>
              <h2 className="text-2xl font-bold text-stone-900">
                Mufti Saeed Abdul Razzaq
              </h2>
              <div className="text-xs text-stone-700 leading-relaxed pt-2">
                <p>Fazil Jamia Farooqia</p>
                <p>Muttakhassis Jamia-tul-Uloom al-Islamiyyah</p>
                <p>Allama Banoori Town Karachi</p>
              </div>
            </div>

            <div className="border-t border-stone-400 pt-4 w-48 mx-auto">
              <p className="font-cinzel text-xs font-bold tracking-wider text-stone-900">
                Al-Meezan Publishers
              </p>
              <p className="text-[11px] text-stone-600">Karachi, Pakistan</p>
            </div>
          </div>
        </PageContainer>

        {/* ================= PAGE 3: IMPRINT & RIGHTS ================= */}
        <PageContainer pageNum="۳ (3)">
          <div className="text-center mt-6">
            <h2 className="font-arabic text-3xl font-bold text-stone-900">
              جُمْلَہ حُقُوقِ بَحَقِّ نَاشِر مَحْفُوظ ہَیں
            </h2>
            <p className="text-xs text-stone-600 italic mt-1">
              Jumla Huqooq Bahaqq-e-Nashir Mehfooz Hain
            </p>
          </div>

          <div className="w-full max-w-md mx-auto my-auto space-y-4 text-xs sm:text-sm">
            <div className="flex justify-between items-center border-b border-dotted border-stone-400 pb-1.5">
              <span className="text-stone-600">Kitab Ka Naam:</span>
              <span className="font-bold text-stone-900">Dalail-ul-Khairat</span>
            </div>
            <div className="flex justify-between items-center border-b border-dotted border-stone-400 pb-1.5">
              <span className="text-stone-600">Tareekh-e-Isha’at:</span>
              <span className="font-bold text-stone-900">2017</span>
            </div>
            <div className="flex justify-between items-center border-b border-dotted border-stone-400 pb-1.5">
              <span className="text-stone-600">Safhat (Total Pages):</span>
              <span className="font-bold text-stone-900">237</span>
            </div>
            <div className="flex justify-between items-center border-b border-dotted border-stone-400 pb-1.5">
              <span className="text-stone-600">Tarteeb:</span>
              <span className="font-bold text-stone-900">Mufti Saeed Abdul Razzaq</span>
            </div>
            <div className="flex justify-between items-center border-b border-dotted border-stone-400 pb-1.5">
              <span className="text-stone-600">Ba-ihtimam:</span>
              <span className="font-bold text-stone-900">Nabeel Ahmad</span>
            </div>
          </div>

          <div className="text-center mb-6">
            <p className="text-xs font-semibold text-stone-600 uppercase tracking-widest">
              Nashir (Publisher)
            </p>
            <p className="font-bold text-base text-stone-900 mt-1">
              Al-Meezan Publishers
            </p>
            <p className="text-xs text-stone-600">Karachi, Pakistan</p>
          </div>
        </PageContainer>

        {/* ================= PAGE 4: COMPLETE FIHRIST ================= */}
        <PageContainer pageNum="۴ (4)">
          <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1.5 px-8 mb-5 bg-amber-50/60 max-w-sm">
            <h2 className="font-arabic text-2xl font-bold text-emerald-900">فِہْرِسْت</h2>
            <p className="text-[11px] font-cinzel font-bold text-amber-900 tracking-wider">
              Fihrist (Table of Contents)
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm px-4">
            {[
              { num: '۱', title: '‘Arḍ-e-Murattab', page: '۴ (4)' },
              { num: '۲', title: 'Asmā’ Allāh al-Ḥusnā', page: '۱۲ (12)' },
              { num: '۳', title: 'Asmā’ an-Nabī ﷺ', page: '۱۸ (18)' },
              { num: '۴', title: 'Du‘ā’ an-Niyyah', page: '۳۳ (33)' },
              { num: '۵', title: 'Pehli Manzil: Baroz Peer', page: '۳۸ (38)' },
              { num: '۶', title: 'Doosri Manzil: Baroz Mangal', page: '۶۰ (60)' },
              { num: '۷', title: 'Teesri Manzil: Baroz Budh', page: '۸۴ (84)' },
              { num: '۸', title: 'Chauthi Manzil: Baroz Jum‘arat', page: '۱۰۸ (108)' },
              { num: '۹', title: 'Panchween Manzil: Baroz Jumu‘ah', page: '۱۳۴ (134)' },
              { num: '۱۰', title: 'Chhati Manzil: Baroz Hafta', page: '۱۶۳ (163)' },
              { num: '۱۱', title: 'Satween Manzil: Baroz Itwar', page: '۱۸۹ (189)' },
              { num: '۱۲', title: 'Aathween Manzil: Baroz Peer', page: '۲۱۶ (216)' },
              { num: '۱۳', title: 'Khatimah', page: '۲۳۲ (232)' },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-baseline border-b border-stone-300 pb-1">
                <span className="text-stone-800 font-medium">
                  {item.num}) {item.title}
                </span>
                <span className="font-cinzel text-xs font-bold text-amber-950">
                  {item.page}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center text-amber-800 text-sm mt-6">❦ ❦ ❦</div>
        </PageContainer>

        {/* ================= PAGE 5 (Book Page 4): ARZ-E-MURATTAB ================= */}
        <PageContainer pageNum="۴" headerTitle="‘Arḍ-e-Murattab">
          <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1.5 px-8 mb-4 bg-amber-50/60 max-w-sm">
            <h2 className="font-arabic text-2xl font-bold text-emerald-900">عَرْضِ مُرَتِّب</h2>
            <p className="text-[11px] font-cinzel font-bold text-amber-900 tracking-wider">
              ‘Arḍ-e-Murattab (Compiler's Preface)
            </p>
          </div>

          <div className="text-xs sm:text-[13px] leading-relaxed text-stone-800 text-justify space-y-3">
            <p>
              Auliya Allah ka qaul hai keh hum ne jo kuch paaya woh Durood Shareef hi ki badolat hi paaya aur zahir hai keh najaat aur tamaam bhalaiyon ka sab se bara sabab Huzoor Akram Sallallahu Alaihi Wa Sallam ka wujood-e-babarakat hi hai jin ke sar-e-mubarak par Allah Ta’ala ne mahboobiyyat ka taaj sajaya.
            </p>
            <p>
              Aap Sallallahu Alaihi Wa Sallam par salat-o-salam bhejna tamaam khoobiyon aur bhalaiyon ki kunji hai. Salat-o-salam par har zamane ke ahlullah ne kitabein tasneef keen, magar Hazrat Syed Ahmad bin Sulaiman Jazuli (Rahimahullah) ki taleef <em>Dalail-ul-Khairat</em> ko jo maqbooliyyat hasil hui woh apni misal aap hai. Bilad-e-Arab wa Ajam aur tamaam atraaf-e-aalam mein is ki qira’at jaari wa saari hai.
            </p>
            <p>
              Agarcheh Durood-o-Salam ke liye kisi ki ijazat zaroori nahin magar tasalsul ki imtiyazi wa khusoosi shaan ki wajah se kisi Allah wale ki ijazat se Durood Shareef parhna yaqeenan zyadati-e-nafa’ ka sabab banega. Isi wajah se banda ne apni sanad kitab ke shuru mein darj kar di hai.
            </p>
            <p>
              Tamaam parhne walon se guzarish hai keh apne ma’moolat mein is kitab ko shamil karein aur banda ko aur jumla mu’awineen ko apni duaon mein yaad rakhein. Dauran-e-qira’at agar kisi ghalti ki taraf tawajjuh ho to banda ko muttala’ karein, yeh aap ka banda par ehsan hoga.
            </p>
          </div>

          <div className="text-right mt-6 text-xs sm:text-sm">
            <p className="font-medium text-stone-700">Faqat Was-Salam</p>
            <p className="font-bold text-emerald-900 text-base">Saeed Abdul Razzaq</p>
            <p className="text-stone-600 text-xs font-semibold">+92 321 2022205</p>
          </div>
        </PageContainer>

        {/* ================= PAGE 6 (Book Page 5): HIDAYAT (PART 1) ================= */}
        <PageContainer pageNum="۵" headerTitle="Chand Zaroori Hidayat">
          <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1 px-8 mb-4 bg-amber-50/60 max-w-sm">
            <h2 className="font-arabic text-2xl font-bold text-emerald-900">چَنْد ضَرُورِی ہِدَایَات</h2>
            <p className="text-[11px] font-cinzel font-bold text-amber-900 tracking-wider">
              Chand Zaroori Hidayat (Essential Guidelines)
            </p>
          </div>

          <div className="text-xs sm:text-[13px] leading-relaxed text-stone-800 space-y-3.5 text-justify">
            <div className="flex gap-2.5">
              <span className="font-bold text-emerald-800 text-sm">❶</span>
              <p>
                Dalail Shareef ka wird karte hue wahi niyat ki jaye jo <strong>Du‘ā’ an-Niyyah</strong> mein mazkoor hai. Sirf kitab ki tilawat maqsood na banayi jaye balke maqsood Aap Sallallahu Alaihi Wa Sallam ki khidmat-e-aqdas mein Durood Shareef ka hadya pesh karna ho aur is kitab ko us ke liye zariya samjha jaye.
              </p>
            </div>

            <div className="flex gap-2.5">
              <span className="font-bold text-emerald-800 text-sm">❷</span>
              <p>
                Durood Shareef ke fazail mein Quran-e-Hakeem aur saheeh ahadeeth-e-mubarakah mein waarid nusoos pesh-e-nazar rakhe jayein. Parhte waqt ikhlas wa adab ke sath un fazail ka istehzar, shu’oor wa ehsas behad mufeed hai.
              </p>
            </div>

            <div className="flex gap-2.5">
              <span className="font-bold text-emerald-800 text-sm">❸</span>
              <p>
                Dalail ka wird hamare mashaikh ka ma’mool raha hai. Hazrat Haji Imdadullah Muhajir Makki (Rahimahullah) ke bare mein ma’roof hai keh aap safar wa hazar mein hamesha teen kitabein apne sath rakhte the: Quran Shareef, Masnavi Shareef, aur Dalail-ul-Khairat. Hazrat Banoori (Rahimahullah) farmaya karte the keh Dalail ka wird ek kamil muttabi’-e-sunnat murshid ke hath par bai’at ka kaam deta hai. Hazrat wala ke irshad ki taeed is se bhi hoti hai keh saheeh hadeeth mein waarid hai keh:
              </p>
            </div>
          </div>

          <div className="border border-stone-800 rounded p-3 bg-stone-50 text-center mt-4">
            <div className="font-arabic text-xl font-bold text-stone-950 dir-rtl">
              مَنْ صَلَّى عَلَيَّ مَرَّةً صَلَّى اللهُ عَلَيْهِ عَشْرًا
            </div>
            <div className="text-xs text-stone-700 mt-1 font-sans">
              Jo mujh par ek baar durood bhejta hai, Allah us par das (10) baar rehmat nazil farmata hai.
            </div>
          </div>
        </PageContainer>

        {/* ================= PAGE 7 (Book Page 6): HIDAYAT (PART 2) ================= */}
        <PageContainer pageNum="۶" headerTitle="Chand Zaroori Hidayat">
          <div className="text-xs text-stone-600 mb-1">Aur Darimi Shareef ki riwayat mein hai:</div>
          <div className="border border-stone-800 rounded p-2.5 bg-stone-50 text-center mb-3">
            <div className="font-arabic text-xl font-bold text-stone-950 dir-rtl">
              صَلَّى اللهُ عَلَيْهِ وَمَلَائِكَتُهُ سَبْعِينَ مَرَّةً
            </div>
            <div className="text-xs text-stone-700 mt-1">
              Allah Ta’ala aur Us ke farishte us par sattar (70) baar rehmat nazil farmate hain.
            </div>
          </div>

          <div className="text-xs text-stone-600 mb-1">Aur Quran-e-Kareem mein hai:</div>
          <div className="border border-stone-800 rounded p-2.5 bg-stone-50 text-center mb-3">
            <div className="font-arabic text-xl font-bold text-stone-950 dir-rtl leading-relaxed">
              هُوَ الَّذِي يُصَلِّي عَلَيْكُمْ وَمَلَائِكَتُهُ لِيُخْرِجَكُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ
            </div>
            <div className="text-xs text-stone-700 mt-1">
              Woh zaat (Allah Ta’ala) aur Us ke farishte tum par rehmat nazil farmate hain taakeh tumhein (jahalat ki) andheriyon se (iman ke) noor ki taraf le jayein.
            </div>
          </div>

          <div className="text-xs sm:text-[13px] leading-relaxed text-stone-800 text-justify space-y-2">
            <p>
              Hadith Shareef ke mutabiq Durood Shareef parhne wale par Allah Ta’ala aur farishton ki taraf se salat ka nuzool hota hai, aur Quran Shareef se ma’loom hua keh jis shakhs par Allah Ta’ala aur farishton ki taraf se salat ka nuzool hota hai woh har qism ki zulmaat (shirk, kufr, fisq, nifaq, ghaflat waghaira) se nikal kar noor (iman, tauheed, ikhlas, yaqeen, ita’at waghaira) mein dakhil kar diya jata hai, aur bai’at se bhi yahi maqsood hua karta hai.
            </p>
            <div className="flex gap-2 pt-2">
              <span className="font-bold text-emerald-800 text-sm">❹</span>
              <p>
                Koi bhi zikr ho us par mudawamat (pabandi) bohot mufeed hoti hai, khusoosan Durood Shareef ka wird pabandi ke sath kiya jaye. Nagha ki soorat mein Aap Sallallahu Alaihi Wa Sallam ke qalb-e-aqdas ki pareshani ka ehtimal hai (wal-‘iyadhu billah). Hadith Shareef mein waarid hua
              </p>
            </div>
          </div>
        </PageContainer>

        {/* ================= PAGE 8 (Book Page 7): HIDAYAT & WAZAHATAIN ================= */}
        <PageContainer pageNum="۷" headerTitle="Chand Zaroori Hidayat">
          <div className="text-xs sm:text-[13px] leading-relaxed text-stone-800 text-justify space-y-2.5">
            <p>
              hai keh Durood-o-Salam padhte waqt Aap Sallallahu Alaihi Wa Sallam ki rooh-e-mubarak padhne wale ki taraf mutawajjih hoti hai aur sharaf-e-jawab se sarfaraz kiya jata hai. Yeh woh na’mat-e-uzma hai jis ke muqable mein ek aashiq ki nazar mein haft-iqlīm to kya hasht-bahisht bhi heech hain. Is azeem na’mat se mehromi aur Mahboob-e-Rabb-ul-Kainat Hazrat Muhammad Sallallahu Alaihi Wa Sallam ko Durood-o-Salam bhejne mein kotahi karna qanoon-e-ishq-o-muhabbat ki nigah mein kitne bade nuqsan wa khasare ka sabab hai aur kitna bara jurm hai, is ka tasawwur karna bhi muhaal hai. Is liye hatta-al-imkan is baat ki koshish ki jaye keh pabandi aur ehtimam ke sath Durood Shareef ka wird kiya jaye.
            </p>
            <div className="flex gap-2 pt-1">
              <span className="font-bold text-emerald-800 text-sm">❺</span>
              <p>
                Behtar yeh hai keh apne shaikh-e-muhtaram ya kisi aise mustanad buzurg jin ko Dalail parhne ki mashaikh se ijazat hasil ho, un ki ijazat se Dalail Shareef ka wird kiya jaye.
              </p>
            </div>
          </div>

          <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1 px-8 my-3 bg-amber-50/60 max-w-sm">
            <h2 className="font-arabic text-xl font-bold text-emerald-900">چَنْد ضَرُورِی وَضَاحَتِیں</h2>
            <p className="text-[10px] font-cinzel font-bold text-amber-900 tracking-wider">
              Chand Zaroori Wazahatain (Necessary Clarifications)
            </p>
          </div>

          <div className="text-xs sm:text-[13px] leading-relaxed text-stone-800 text-justify space-y-2">
            <p>
              Dalail-ul-Khairat ke ba’z alfaz mein ho sakta hai kisi ko kuch taraddud ho, is liye chand wazahatein jumla arz-e-khidmat hain:
            </p>
            <div className="flex gap-2">
              <span className="font-bold text-emerald-800">❶</span>
              <p>
                Asma-un-Nabi Sallallahu Alaihi Wa Sallam mein <em>Rahmat</em>, <em>Ghiyath</em> ya <em>Kashif-ul-Kurab</em> qism ke jo alfaz aaye hain agar khaljan ho to unhein Aap Sallallahu Alaihi Wa Sallam ki dunya mein hayat-e-tayyiba aur hashr mein aane wali haalat par mahmool kar liya jaye.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="font-bold text-emerald-800">❷</span>
              <p>
                <span className="font-arabic font-bold text-stone-950 dir-rtl text-sm">وَنُورًا عَلَى نُورِهِ الَّذِي مِنْهُ خَلَقْتَهُ</span> ko aalam-e-arwah mein khalq par mahmool kiya jaye ya
              </p>
            </div>
          </div>
        </PageContainer>

        {/* ================= PAGE 9 (Book Page 8): WAZAHATAIN (CONTINUED) ================= */}
        <PageContainer pageNum="۸" headerTitle="Chand Zaroori Wazahatain">
          <div className="text-xs sm:text-[13px] leading-relaxed text-stone-800 text-justify space-y-3">
            <p>
              is ka ta’alluq rooh se jorrein na keh khalq-e-jism-e-athar se.
            </p>
            <div className="flex gap-2">
              <span className="font-bold text-emerald-800">❸</span>
              <p>
                Khitab-o-nida ka jahan zikr ho wahan yeh tasawwur kiya jaye keh meri aawaz farishte khidmat-e-aqdas Sallallahu Alaihi Wa Sallam mein pahuncha rahe hain ya Aap Sallallahu Alaihi Wa Sallam ko apne zehn aur apne tasawwur mein laa kar khitab karein ya apne aap ko Rawdah-e-Aqdas par hazir tasawwur kar ke padhein.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="font-bold text-emerald-800">❹</span>
              <p>
                <span className="font-arabic font-bold text-stone-950 dir-rtl text-sm">حَتَّى لَا يَبْقَى مِنَ الرَّحْمَةِ شَيْءٌ</span> waghaira mein sifat-e-Khudawandi ki mehdoodiyyat ka jo shubah paida hota hai us ke kai jawab hain: Awwalan yeh alfaz ma’thoor hain, samajh mein na aayein to mutashabihaat mein se samjhein. Thaniyan in alfaz se haqeeqi ma’ni murad nahin balke yeh kasrat se kinaya hai jaisa keh <em>sab’een</em> (sattar) waghaira mehdood adad ke alfaz kasrat se kinaya ke liye aate hain. Thālithan rehmat, barkat, salam waghaira sifat ke afrad to la-mutanahi hain lekin anwa’ mutanahi hain, yahan tanahi-e-anwa’ murad hai na keh tanahi-e-afrad.
              </p>
            </div>
            <p className="pt-2 border-t border-stone-300">
              Lekin in tamaam guzarishaat ke bawajood agar kisi sahib-e-ilm qari ko kisi ibarat se itminan-e-khatir na ho to woh use na padhe, hamare buzurgon mein is ki ba’z misalein maujood hain keh woh ba’z mooham ibaraton ko nahin padha karte the.
            </p>
          </div>
        </PageContainer>

        {/* ================= PAGE 10 (Book Page 9): READING METHOD ================= */}
        <PageContainer pageNum="۹" headerTitle="Kitab Parhne Ka Tareeqa">
          <div className="mx-auto text-center border-2 border-double border-amber-800/60 rounded-full py-1.5 px-8 mb-5 bg-amber-50/60 max-w-sm">
            <h2 className="font-arabic text-2xl font-bold text-emerald-900">کِتَاب پَڑھْنِے کَا طَرِیقَہ</h2>
            <p className="text-[11px] font-cinzel font-bold text-amber-900 tracking-wider">
              Kitab Parhne Ka Tareeqa (Method of Recitation)
            </p>
          </div>

          <div className="text-xs sm:text-sm leading-loose text-stone-800 text-justify space-y-4 px-2">
            <p>
              <em>Dalail-ul-Khairat</em> ko aath (8) manzilon mein taqseem kiya gaya hai:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-[13px]">
              <li>Pehli manzil Peer (Monday) ke din se shuru hoti hai.</li>
              <li>Aathween manzil Peer (Monday) ke din hi ikhtitam ko pahunchti hai.</li>
              <li>Goya Peer ke din do manzilein (pehli aur aakhri) padhi jayein gi.</li>
            </ul>
            <p className="bg-amber-50 border border-amber-300 rounded p-3 text-stone-900 font-medium">
              Rozana ki manzil padhne se pehle:
              <br />
              <strong>1.</strong> Allah Ta’ala ke Asmā’-e-Ḥusnā,
              <br />
              <strong>2.</strong> Aap Sallallahu Alaihi Wa Sallam ke Asmā’-e-Mubārakah,
              <br />
              <strong>3.</strong> Rawḍah Mubārakah ki sifat,
              <br />
              <strong>4.</strong> Aur Du‘ā’-e-Niyyat ko padha jaye,
              <br />
              aur phir manzil shuru se aakhir tak padhi jaye.
            </p>
          </div>
        </PageContainer>

      </main>
    </div>
  );
}

// Reusable Page Frame Component
function PageContainer({ children, pageNum, headerTitle }) {
  return (
    <article className="w-full max-w-2xl min-h-[860px] bg-[#fffdfa] shadow-2xl rounded-sm p-4 sm:p-6 flex flex-col justify-between border-2 border-stone-800">
      <div className="border border-stone-800 p-1 flex-1 flex flex-col justify-between">
        <div className="border border-stone-800 p-4 sm:p-6 flex-1 flex flex-col justify-between">
          <header className="flex justify-between items-center border-b border-stone-400 pb-2 mb-4 text-xs font-semibold text-stone-700">
            <span>{headerTitle || 'دَلَائِلُ الْخَيْرَاتِ'}</span>
            <span className="font-cinzel text-sm text-stone-900 font-bold">{pageNum}</span>
            <span className="font-arabic text-base text-stone-900 dir-rtl">دَلَائِلُ الْخَيْرَاتِ</span>
          </header>
          <div className="flex-1 flex flex-col justify-start">{children}</div>
          <footer className="flex justify-between items-center border-t border-stone-400 pt-2 mt-4 text-[11px] text-stone-600">
            <span>Dala'il al-Khayrat</span>
            <span className="font-cinzel text-xs font-bold text-stone-800">Safah {pageNum}</span>
            <span>Al-Meezan Publishers</span>
          </footer>
        </div>
      </div>
    </article>
  );
}