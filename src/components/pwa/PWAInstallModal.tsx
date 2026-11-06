import React, { useState } from 'react';
import {
  X,
  Smartphone,
  Download,
  Share,
  PlusSquare,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  PackageCheck,
  HelpCircle,
} from 'lucide-react';
import { AURI_IMAGES } from '../../data/mockData';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInstallDirect: () => void;
  canPromptDirectly: boolean;
  isIOS: boolean;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  isOpen,
  onClose,
  onInstallDirect,
  canPromptDirectly,
  isIOS,
}) => {
  const [activeTab, setActiveTab] = useState<'direct' | 'apk'>('direct');

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.origin : 'https://auri.app';
  const pwaBuilderUrl = `https://www.pwabuilder.com?url=${encodeURIComponent(currentUrl)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-lg rounded-3xl border border-sky-400/25 bg-white dark:bg-[#070B14] p-6 shadow-2xl text-slate-900 dark:text-white space-y-4 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header with AURI Official App Icon */}
        <div className="flex items-center gap-3.5 pr-8">
          <div className="w-14 h-14 rounded-2xl overflow-hidden border border-sky-400/30 shadow-lg shadow-sky-950/30 bg-[#0B1536] p-0.5 shrink-0">
            <img
              src={AURI_IMAGES.logo}
              alt="AURI App Icon"
              className="w-full h-full object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-400/30 mb-0.5">
              <Sparkles className="w-3 h-3" />
              <span>AURI · APP OFICIAL</span>
            </div>
            <h3 id="pwa-install-title" className="text-lg font-bold font-display leading-tight">
              Instalar o AURI
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Escolha como deseja ter o AURI no seu Android
            </p>
          </div>
        </div>

        {/* Tabs: Instalação Direta vs Arquivo APK */}
        <div className="flex rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('direct')}
            className={`flex-1 py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === 'direct'
                ? 'bg-white dark:bg-sky-600 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Instalar no Celular</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('apk')}
            className={`flex-1 py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === 'apk'
                ? 'bg-white dark:bg-sky-600 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <PackageCheck className="w-3.5 h-3.5" />
            <span>Arquivo .APK / Play Store</span>
          </button>
        </div>

        {/* TAB 1: Direct PWA Install (Standard for Android) */}
        {activeTab === 'direct' && (
          <div className="space-y-4">
            {/* Benefits list */}
            <div className="space-y-2 bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/80 text-xs">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                <span><strong>Sem aviso de APK perigoso:</strong> instala com segurança oficial</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                <span><strong>Tela cheia (Standalone)</strong> sem a barra de URL do navegador</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                <span><strong>Ícone oficial na grade de apps</strong> do seu smartphone</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                <span><strong>Reprodução musical contínua</strong> e cache offline</span>
              </div>
            </div>

            {/* Action / Instructions depending on device */}
            {canPromptDirectly ? (
              <div className="space-y-2">
                <button
                  onClick={() => {
                    onInstallDirect();
                    onClose();
                  }}
                  className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-sky-500 hover:bg-sky-400 text-slate-950 flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 active:scale-[0.98] transition-all"
                >
                  <Download className="w-4 h-4 fill-slate-950" />
                  <span>Instalar AURI Agora (1 Toque)</span>
                </button>
                <p className="text-[11px] text-center text-slate-400">
                  O Android criará o aplicativo na sua tela inicial com ícone oficial.
                </p>
              </div>
            ) : isIOS ? (
              <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800/50 space-y-2 text-xs">
                <p className="font-semibold text-sky-900 dark:text-sky-200">
                  No Safari (iPhone / iPad):
                </p>
                <ol className="space-y-1.5 text-slate-700 dark:text-slate-300 list-decimal list-inside pl-1">
                  <li className="flex items-center gap-1.5">
                    <span>Toque no botão Compartilhar</span>
                    <Share className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 inline" />
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span>Escolha</span>
                    <strong className="text-sky-700 dark:text-sky-300">"Adicionar à Tela de Início"</strong>
                    <PlusSquare className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 inline" />
                  </li>
                </ol>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                  <p className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-sky-500" />
                    <span>Instalação rápida pelo Chrome:</span>
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    No menu do navegador (<strong>⋮</strong> três pontos no topo), toque em{' '}
                    <strong className="text-sky-600 dark:text-sky-400">"Instalar aplicativo"</strong> ou{' '}
                    <strong className="text-sky-600 dark:text-sky-400">"Adicionar à tela inicial"</strong>.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
                >
                  Entendido
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: How to get the actual .APK / Google Play package */}
        {activeTab === 'apk' && (
          <div className="space-y-3.5 text-xs">
            <div className="p-3.5 rounded-2xl bg-sky-50 dark:bg-sky-950/50 border border-sky-300/40 dark:border-sky-800/60 space-y-2">
              <div className="flex items-center gap-2 text-sky-800 dark:text-sky-300 font-bold">
                <PackageCheck className="w-4 h-4" />
                <span>Como transformar o AURI em arquivo .APK</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                O AURI já possui todos os arquivos necessários (<strong>manifest.json</strong>, <strong>ícones adaptativos</strong> e <strong>twa-manifest.json</strong>).
                Você pode gerar o arquivo <strong>.APK</strong> para instalar direto no Android ou o <strong>.AAB</strong> para publicar na Google Play usando o <strong>PWABuilder</strong> (ferramenta oficial mantida pela Microsoft e recomendada pelo Google).
              </p>
            </div>

            <div className="space-y-2 bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/80">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                Passo a passo para gerar o seu .APK:
              </p>
              <ol className="space-y-1.5 text-slate-600 dark:text-slate-300 list-decimal list-inside pl-1">
                <li>Abra o gerador oficial <strong>PWABuilder</strong>.</li>
                <li>A URL do AURI já está configurada automaticamente.</li>
                <li>Clique em <strong>"Package for Stores"</strong> e selecione <strong>Android</strong>.</li>
                <li>Baixe o seu pacote com o arquivo <strong>.apk</strong> assinado ou pronto para testes!</li>
              </ol>
            </div>

            <a
              href={pwaBuilderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm bg-sky-500 hover:bg-sky-400 text-slate-950 flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 active:scale-[0.98] transition-all"
            >
              <span>Gerar Arquivo .APK no PWABuilder</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <p className="text-[11px] text-center text-slate-400 flex items-center justify-center gap-1">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Dica: A instalação direta (Aba 1) funciona sem precisar de APK.</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
