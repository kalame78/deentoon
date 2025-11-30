import React from 'react';
import { 
  WebtoonStrip, 
  Panel, 
  MainTitle, 
  SectionTitle, 
  Narrative, 
  Illustration, 
  Bubble, 
  VerifiedBadge, 
  InfoBox, 
  Tag 
} from './components/WebtoonComponents';
import { InteractiveCarnet } from './components/InteractiveCarnet';

const App: React.FC = () => {
  return (
    <div className="flex justify-center w-full bg-[#333] min-h-screen py-0 md:py-10">
      <WebtoonStrip>
        
        {/* === 1. COUVERTURE === */}
        <Illustration 
          prompt="A mysterious ancient leather notebook titled 'LA FIN DES TEMPS' glowing with golden light on a dark wooden table, cinematic lighting, comic book style, highly detailed digital art"
          alt="Cover" 
        />
        
        <Panel theme="dark">
          <p className="font-oswald tracking-[5px] text-[#aaa] mb-2 text-sm md:text-base">CARNET DE QUESTIONS & RÉPONSES</p>
          <MainTitle>LA FIN<br />DES TEMPS</MainTitle>
          <p className="text-[#4ECDC4] text-[24px] md:text-[32px] mt-5 font-bold">COMPRENDRE LES SIGNES AVEC DES SOURCES AUTHENTIQUES</p>
          <p className="text-[#888] text-[18px] mt-2">Basé sur les questions authentiques d'élèves de 11 à 17 ans.</p>
          
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            <Tag text="RNAL" />
            <Tag text="EDUCA" />
            <Tag text="TRUSTÉ" />
          </div>
        </Panel>

        {/* === 2. INTRODUCTION === */}
        <Panel>
          <SectionTitle color="#333">INTRODUCTION</SectionTitle>
          <br />
          <Bubble>"Pourquoi poser des questions est une force ?"</Bubble>
          <Narrative>
            Votre curiosité est un trésor. Les compagnons du Prophète posaient constamment des questions pour mieux comprendre leur foi.
          </Narrative>
        </Panel>

        <Illustration 
          prompt="A young teenager silhouette looking up at a beautiful starry night sky with wonder and curiosity, deep blue atmosphere, shooting star, webtoon style, digital art"
          alt="Intro" 
        />

        <Panel>
          <InfoBox borderColor="#2ecc71" bg="#eafaf1">
            <p className="m-0">
              Ce carnet est conçu pour répondre à <strong>VOS questions</strong> en se basant sur ce qu'il y a de plus sûr : les sources authentiques.
              <span className="text-[20px] text-[#555] mt-2 block italic">Notre voyage vers la clarté commence maintenant.</span>
            </p>
          </InfoBox>
        </Panel>

        {/* === 3. CHAPITRE 1 : L'HORLOGE === */}
        <Panel theme="dark">
          <SectionTitle dark>CHAPITRE 1</SectionTitle>
          <Narrative className="text-[#eee]">LA GRANDE HORLOGE DU TEMPS</Narrative>
          <Narrative className="text-[#aaa]">C'est quoi exactement, les 'Signes de l'Heure' ?</Narrative>
        </Panel>

        <Illustration 
          prompt="A surreal ancient clock or hourglass melting in a vast desert landscape, symbolizing the passing of time and the end of an era, dramatic shadows, mystery, webtoon style"
          alt="Horloge" 
        />

        <Panel theme="dark" noPadding className="pb-16 px-8 md:px-20 pt-0">
          <div className="flex flex-col md:flex-row gap-5 mt-10">
            <div className="flex-1 border-2 border-[#555] p-8 text-left bg-[#2a2a2a]">
              <h3 className="text-[#FFD700] font-oswald text-[30px] m-0 mb-2">SIGNES MINEURS</h3>
              <p className="text-[22px] text-[#ccc] leading-snug">Nombreux. Sur une longue période. Annoncent que l'Heure se rapproche. Certains sont déjà apparus.</p>
            </div>
            <div className="flex-1 border-2 border-[#d35400] p-8 text-left bg-[#2a2a2a]">
              <h3 className="text-[#d35400] font-oswald text-[30px] m-0 mb-2">SIGNES MAJEURS</h3>
              <p className="text-[22px] text-[#ccc] leading-snug">10 événements extraordinaires qui se succéderont rapidement, annonçant l'arrivée imminente.</p>
            </div>
          </div>
        </Panel>

        {/* === 4. LA LISTE === */}
        <Panel>
          <SectionTitle color="#000">LES 10 SIGNES MAJEURS</SectionTitle>
          <Narrative>
            Quelle est la liste des 10 signes majeurs ?<br />
            Un hadith authentique nous donne la liste précise. <VerifiedBadge />
          </Narrative>
        </Panel>

        <Illustration 
          prompt="An ancient rolled parchment scroll with glowing arabic calligraphy text floating in magical dust, mysterious atmosphere, old paper texture, webtoon style"
          alt="Liste" 
          height="h-[400px]" 
        />

        <Panel>
          <ul className="list-none p-0 text-left inline-block max-w-2xl">
            {[
              "La Fumée (Ad-Dukhan)",
              "Le Dajjal (L'Antéchrist)",
              "La Bête (Ad-Dabba)",
              "Le lever du Soleil de l'Ouest",
              "La descente de Jésus ('Issa) fils de Marie",
              "Gog et Magog (Ya'juj wa Ma'juj)",
              "3 grands effondrements de terre",
              "Un grand feu sortant du Yémen"
            ].map((item, idx) => (
              <li key={idx} className="text-[26px] mb-4 pl-10 relative">
                <span className="absolute left-0 text-[#d35400] text-[30px]">►</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="text-right text-[18px] text-[#777] mt-5">Source: Sahih Muslim</p>
        </Panel>

        {/* === 5. CLARIFICATIONS === */}
        <Panel theme="gray">
          <SectionTitle color="#2980b9">CLARIFICATIONS</SectionTitle>
          <Narrative>Où classer certains événements historiques ou actuels ?</Narrative>
          
          <InfoBox borderColor="#d35400" bg="white">
            <strong>1. La mission et la mort du Prophète ?</strong><br />
            C'est un signe mineur qui montre l'extrême proximité de l'Heure. <VerifiedBadge />
            <span className="block text-[18px] mt-2 text-[#555] italic">Source: "J'ai été envoyé, moi et l'Heure, comme ces deux doigts." (Sahih al-Bukhari)</span>
          </InfoBox>

          <Illustration 
            prompt="A microscopic view of a virus cell, danger symbol, scientific illustration style but colorful, webtoon style art"
            alt="Virus"
            height="h-[200px]"
            className="w-[200px] rounded-full border-4 border-white shadow-lg mx-auto my-6"
          />

          <InfoBox borderColor="#c0392b" bg="white">
            <strong>2. Les épidémies comme le Covid ?</strong><br />
            La multiplication des épidémies est citée comme un <strong>signe mineur</strong>. Une pandémie spécifique n'est pas un signe majeur, mais un rappel d'Allah. <VerifiedBadge />
          </InfoBox>
        </Panel>

        {/* === 6. DAJJAL === */}
        <Panel theme="dark">
          <SectionTitle color="#e74c3c">CHAPITRE 2</SectionTitle>
          <Narrative className="text-white">LE DAJJAL - FAIRE FACE À L'ÉPREUVE</Narrative>
          <Bubble>"Faut-il fuir ou combattre ?"</Bubble>

          <div className="text-left inline-block mt-5 max-w-3xl">
            <p className="text-[26px] text-[#ddd] mb-6">
              <span className="text-[#FFD700] font-bold block">1. PRÉCAUTION INDIVIDUELLE : S'éloigner.</span>
              Le Prophète a conseillé de l'éviter car sa tentation sera immense.
            </p>
            <p className="text-[26px] text-[#ddd]">
              <span className="text-[#e74c3c] font-bold block">2. OBLIGATION COLLECTIVE : Rester ferme.</span>
              Si la confrontation est inévitable, il faut rejoindre l'armée des croyants.
            </p>
          </div>
        </Panel>

        <Illustration 
          prompt="A brave person standing firm protected by a glowing shield of light against a dark chaotic storm background, spiritual protection, epic composition, webtoon style"
          alt="Protection" 
        />

        <Panel theme="dark">
           <div className="border-2 border-[#0f0] text-[#0f0] p-6 font-mono text-[20px] md:text-[24px] inline-block bg-black/50">
            CHEAT CODE : Mémoriser les 10 premiers versets de la sourate Al-Kahf.
          </div>
        </Panel>

        {/* === 7. INFO SENSIBLE === */}
        <Panel>
           <SectionTitle color="#c0392b">INFO SENSIBLE</SectionTitle>
           <Narrative>Le Dajjal et le croyant : l'épreuve de foi ultime.</Narrative>
           <p className="text-[24px] font-bold mt-4">RUMEUR : "Est-il vrai qu'il va couper la tête des musulmans ?"</p>
           <div className="mt-2">
             <VerifiedBadge label="FAUX ❌" color="#c0392b" />
           </div>
        </Panel>

        <Illustration 
          prompt="A desert mirage shimmering in the heat, an illusion of a beautiful oasis that looks glitchy and fake, optical illusion, distorted reality, webtoon style"
          alt="Illusion" 
        />

        <Panel>
          <InfoBox borderColor="#333" bg="#fff">
            <p>
              <strong>La Leçon :</strong> Son pouvoir est une <strong>ILLUSION</strong> limitée par Allah. La vraie foi ne peut être brisée.<br />
              Le jeune croyant dira : <em>"Ma certitude que tu es le Dajjal n'a jamais été aussi grande !"</em><br />
              <span className="text-[18px] text-[#777] block mt-2">Source: Sahih al-Bukhari</span>
            </p>
          </InfoBox>
        </Panel>

        {/* === 8. TRIUMPH === */}
        <Panel theme="dark">
          <SectionTitle color="#2980b9">LE TRIOMPHE</SectionTitle>
          <Narrative className="text-white">Alors, qui va vraiment mettre fin à l'épreuve ?</Narrative>
        </Panel>

        <Illustration 
          prompt="The beautiful white minaret of Damascus standing tall under a dramatic sky with a beam of divine light descending, angelic atmosphere, hope, webtoon style"
          alt="Minaret" 
        />

        <Panel theme="dark">
          <p className="font-bangers text-[50px] md:text-[80px] text-white m-0">C'EST LE PROPHÈTE 'ISSA (JÉSUS)</p>
          <p className="text-[28px] text-[#aaa]">"Il le rattrapera à la porte de Ludd et le tuera."</p>
          <p className="text-[18px] text-[#555] mt-5">Source : Sahih Muslim 2937a</p>
        </Panel>

        {/* === INTERACTIVE AI SECTION === */}
        <InteractiveCarnet />

        {/* === 9. CONCLUSION === */}
        <Panel theme="dark" className="pb-0">
          <SectionTitle color="#2ecc71">CONCLUSION</SectionTitle>
          <Narrative className="text-white">DE LA CONNAISSANCE À L'ACTION</Narrative>
        </Panel>

        <Illustration 
          prompt="A close up of a small green seedling sprouting from dry cracked rock or earth, symbolizing hope, resilience and new life, sunlight, webtoon style"
          alt="Plante" 
          height="h-[400px]" 
        />

        <Panel theme="dark">
          <Narrative className="text-[#ddd]">Trois étapes pour aujourd'hui :</Narrative>
          <ul className="list-none p-0 inline-block text-left text-[#ddd] text-[24px]">
            <li className="mb-2">1. Cherche le savoir authentique.</li>
            <li className="mb-2">2. Renforce ta foi (Coran).</li>
            <li className="mb-2">3. Concentre-toi sur tes actions.</li>
          </ul>
          
          <div className="mt-[60px] p-10 border-t border-[#333]">
            <p className="font-oswald text-[#555]">MAGA-DEEN © 2025<br />LA CAVERNE DES ADOS</p>
          </div>
        </Panel>

      </WebtoonStrip>
    </div>
  );
};

export default App;