import { FaGithub, FaLinkedin, FaEnvelope, FaGlobe } from "react-icons/fa";

export default function Footer(){
    return(
        <footer className="fixed bottom-0 left-0 w-full bg-transparent text-white-900 ">
            
            <div className="mx-auto px-6 h-30 flex items-center gap-6 text-4xl justify-center">

              <h1 class="text-xl font-light tracking-widest text-slate-800 uppercase">Adriano Valença</h1>

                <a 
                    href="https://github.com/AdrianoValenca7" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:scale-125 transition-transform duration-200"
                    title="Meu GitHub"
                >
                    <FaGithub />
                </a>
                    
                <a 
                    href="https://www.linkedin.com/in/adriano-valen%C3%A7a-8a1811349/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:scale-125 transition-transform duration-200"
                    title="Meu LinkedIn"
                >
                    <FaLinkedin />
                </a>
                    
                <a 
                    href="mailto:adrianovalenca2004@gmail.com" 
                    className="hover:scale-125 transition-transform duration-200"
                    title="Me mande um E-mail"
                >
                    <FaEnvelope />
                </a>
                
                <a 
                    href="https://portifolio-8in4e0k3q-avalenca7474s-projects.vercel.app/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:scale-125 transition-transform duration-200"
                    title="Acessar Portfólio"
                >
                    <FaGlobe />
                </a>

            </div>
        </footer>
    );
}