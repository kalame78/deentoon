import React, { useState } from 'react';
import { Panel, SectionTitle, Narrative } from './WebtoonComponents';
import { askScholar } from '../services/geminiService';
import { LoadingState } from '../types';

export const InteractiveCarnet: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setStatus(LoadingState.LOADING);
    setAnswer(null);

    try {
      const response = await askScholar(question);
      setAnswer(response);
      setStatus(LoadingState.SUCCESS);
    } catch (err) {
      setAnswer("Une erreur est survenue. Veuillez réessayer.");
      setStatus(LoadingState.ERROR);
    }
  };

  return (
    <Panel theme="gray" className="border-t-4 border-black">
      <SectionTitle color="#8e44ad">LE GARDIEN DU CARNET</SectionTitle>
      <Narrative className="text-[#555]">
        Tu as une question qui te trotte dans la tête ? Demande au Gardien. Il consulte les sources pour toi.
      </Narrative>

      <div className="max-w-2xl mx-auto mt-8">
        <form onSubmit={handleSubmit} className="relative">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Pose ta question ici (ex: Quels sont les petits signes ?)"
            className="w-full p-6 text-xl font-patrick border-4 border-black rounded-xl focus:outline-none focus:ring-4 focus:ring-[#8e44ad] resize-none h-32 shadow-[5px_5px_0_rgba(0,0,0,0.2)]"
            disabled={status === LoadingState.LOADING}
          />
          <button
            type="submit"
            disabled={status === LoadingState.LOADING}
            className={`absolute bottom-4 right-4 bg-[#8e44ad] text-white font-oswald text-xl px-6 py-2 border-2 border-black hover:bg-[#9b59b6] transition-colors ${status === LoadingState.LOADING ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {status === LoadingState.LOADING ? 'RECHERCHE...' : 'ENVOYER'}
          </button>
        </form>

        {answer && (
            <div className="mt-10 animate-fade-in">
                 <div className="bg-white border-4 border-black rounded-[40px] p-8 text-left relative shadow-[10px_10px_0_#8e44ad]">
                    <div className="absolute -top-6 left-10 bg-[#8e44ad] text-white font-oswald px-4 py-1 border-2 border-black -rotate-2">
                        RÉPONSE DU GARDIEN
                    </div>
                    <div className="prose prose-xl font-patrick text-gray-800 whitespace-pre-line">
                        {answer}
                    </div>
                 </div>
            </div>
        )}
      </div>
    </Panel>
  );
};