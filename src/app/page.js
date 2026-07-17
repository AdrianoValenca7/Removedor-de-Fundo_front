"use client";

import { useState, useRef } from "react";
import Footer from "../../components/footer";

export default function BgRemoverPage() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [resultUrl, setResultUrl] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState("");

    const fileInputRef = useRef(null);
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://removedor-de-fundo-back.onrender.com";

    // Função para lidar com a escolha da imagem
    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            setResultUrl(null);
            setError("");
        }
    };

    // Função para enviar para a API
    const handleRemoveBackground = async () => {
        if (!selectedFile) return;

        setIsProcessing(true);
        setError("");

        const formData = new FormData();
        formData.append("file", selectedFile);

        try {
            const res = await fetch(`${API_URL}/remover-fundo`, {
                method: "POST",
                body: formData,
            });

            if (!res.ok) throw new Error("Falha ao processar a imagem.");

            const imageBlob = await res.blob();
            const imageUrl = URL.createObjectURL(imageBlob);
            setResultUrl(imageUrl);
        } catch (err) {
            setError("Erro ao conectar com a IA. Tente novamente.");
        } finally {
            setIsProcessing(false);
        }
    };

    // Função para limpar tudo e recomeçar
    const handleClear = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        setResultUrl(null);
        setError("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Função para baixar a imagem final
    const handleDownload = () => {
        if (!resultUrl) return;
        const a = document.createElement("a");
        a.href = resultUrl;
        a.download = "imagem-recortada.png";
        document.body.appendChild(a);
        a.click();
        a.remove();
    };

    return (
        /* O fundo azul escuro foi aplicado aqui na div principal */
        <div className="min-h-screen flex flex-col items-center overflow-x-hidden bg-[#0a0f1d] text-white">
            <main className="flex-1 w-full max-w-5xl px-6 py-12 flex flex-col items-center">
                
                <header className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-sans select-none mb-4 tracking-tight">
                        AI Background <span className="text-orange-500 drop-shadow-[0_2px_10px_rgba(249,115,22,0.8)]">Remover</span>
                    </h1>
                    <p className="text-white/80 text-lg">
                        Remova fundos de imagens instantaneamente usando Inteligência Artificial.
                    </p>
                </header>
                
                {/* O CONTEÚDO DINÂMICO ENTRA AQUI */}
                <div className="w-full flex flex-col items-center gap-10">
                    
                    {/* Grid que divide a imagem original e o resultado */}
                    <div className="w-full grid md:grid-cols-2 gap-8">
                        
                        {/* Caixa Esquerda: Upload e Imagem Original */}
                        <div className="border-4 border-white bg-[#111827] p-6 flex flex-col items-center justify-center min-h-[350px] relative">
                            {!previewUrl ? (
                                <div 
                                    className="flex flex-col items-center cursor-pointer group p-8"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <span className="text-6xl text-orange-500 group-hover:scale-125 transition-transform duration-300 mb-4">+</span>
                                    <p className="font-bold text-white text-center text-xl">Clique para enviar sua imagem</p>
                                </div>
                            ) : (
                                <img src={previewUrl} alt="Original" className="max-h-[280px] object-contain border-2 border-orange-500" />
                            )}
                            <input 
                                type="file" 
                                ref={fileInputRef} 
                                className="hidden" 
                                accept="image/*" 
                                onChange={handleFileChange} 
                            />
                        </div>

                        {/* Caixa Direita: Resultado */}
                        <div className="border-4 border-orange-500 bg-[#111827] p-6 flex flex-col items-center justify-center min-h-[350px] relative overflow-hidden">
                            {isProcessing && (
                                <div className="absolute inset-0 bg-[#0a0f1d]/80 flex flex-col items-center justify-center z-10">
                                    <div className="w-12 h-12 border-4 border-white border-t-orange-500 rounded-full animate-spin mb-4"></div>
                                    <p className="text-orange-500 font-bold text-lg animate-pulse">Recortando IA...</p>
                                </div>
                            )}

                            {!resultUrl ? (
                                <p className="text-white/50 font-bold text-center">O resultado aparecerá aqui.</p>
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center bg-[url('https://upload.wikimedia.org/wikipedia/commons/4/48/Checkerboard_pattern.svg')] bg-repeat border-2 border-white">
                                    <img src={resultUrl} alt="Resultado Final" className="max-h-[280px] object-contain drop-shadow-xl" />
                                </div>
                            )}
                        </div>

                    </div>

                    {/* BOTÕES DE AÇÃO */}
                    <div className="flex flex-wrap items-center justify-center gap-6 mt-4">
                        
                        {/* Botão de Remover Fundo */}
                        <button
                            onClick={handleRemoveBackground}
                            disabled={!selectedFile || isProcessing || resultUrl}
                            className="bg-orange-500 text-white font-bold uppercase tracking-wider border-4 border-orange-500 px-8 py-3 hover:bg-transparent hover:text-orange-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Remover Fundo
                        </button>

                        {/* Botão de Baixar (Só aparece quando o resultado está pronto) */}
                        {resultUrl && (
                            <button
                                onClick={handleDownload}
                                className="bg-white text-[#0a0f1d] font-bold uppercase tracking-wider border-4 border-white px-8 py-3 hover:bg-transparent hover:text-white transition-all duration-300"
                            >
                                Baixar PNG
                            </button>
                        )}

                        {/* Botão de Limpar (Aparece se houver qualquer imagem na tela) */}
                        {(previewUrl || resultUrl) && (
                            <button
                                onClick={handleClear}
                                className="bg-transparent text-white font-bold uppercase tracking-wider border-4 border-red-600 px-8 py-3 hover:bg-red-600 transition-all duration-300"
                            >
                                Limpar
                            </button>
                        )}

                    </div>

                    {/* Mensagem de Erro */}
                    {error && (
                        <div className="mt-4 border-2 border-red-500 bg-red-900/50 text-white font-bold px-6 py-3">
                            {error}
                        </div>
                    )}

                </div>
            </main>
            <Footer />
        </div>
    );
}