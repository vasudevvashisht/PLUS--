import React from 'react';
import { Link } from 'react-router-dom';
import AnimatedText from '../components/AnimatedText';
import { MOCK_NEWS } from '../constants';
import InteractiveGallery from '../components/InteractiveGallery';

const HomePage: React.FC = () => {
  const featuredArticle = MOCK_NEWS[1]; // Javier Rojas
  const excerpt = `"Brutalism is misunderstood," he says, wiping dust from his hands. "People see coldness, I see honesty. A building that shows its structure, its bones, is being truthful. I try to bring that same truth to a human scale."`;

  return (
    <div className="w-full">
      {/* Hero section */}
      <section className="relative h-[40vh] flex items-center justify-center text-center px-4 bg-white">
        <div className="relative">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold uppercase tracking-tighter leading-none text-black">
            PLUS Art Collective
          </h1>
        </div>
      </section>

      <AnimatedText text="EXPLORE • DISCOVER • COLLECT •" />

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-wide text-black">
            A Collective Vision
          </h2>
          <p className="mt-6 text-lg text-black/80">
            PLUS+ is a space where new voices in art take center stage. It amplifies visibility, exchange, and possibility. With inclusivity and collaboration at its core, PLUS+ expands how artists, collectors, and communities experience and engage with art.
          </p>
        </div>
      </section>
      
      <div className="bg-neutral-50 border-y border-neutral-200">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h3 className="text-sm uppercase tracking-widest text-black/60">Artist Spotlight</h3>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 text-black">{featuredArticle.title}</h2>
              <p className="mt-2 text-lg text-black/90">
                A Feature on {featuredArticle.artist}
              </p>
              <blockquote className="mt-6 pl-4 border-l-2 border-neutral-400">
                <p className="text-black/80 italic leading-relaxed">
                  {excerpt}
                </p>
              </blockquote>
              <Link
                to="/interviews"
                className="mt-8 inline-block border border-black text-black hover:bg-black hover:text-white uppercase tracking-widest text-sm py-3 px-6 duration-300"
              >
                Read The Full Story
              </Link>
            </div>
            <div>
              <img src="/original.jpg" alt="A contemporary art installation with two large, reflective blue sculptures." className="w-full h-auto object-cover"/>
            </div>
          </div>
        </section>
      </div>
       
       <AnimatedText text="NEW PERSPECTIVES • BOLD STATEMENTS •" />
       
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <img src="https://picsum.photos/seed/gallery/800/1000" alt="Gallery interior" className="w-full h-auto object-cover"/>
                </div>
                <div className="max-w-md mx-auto">
                     <h3 className="text-2xl md:text-4xl font-bold uppercase tracking-wide text-black">Featured Exhibition</h3>
                     <p className="mt-4 text-xl text-black/90">Ephemeral Forms</p>
                     <p className="mt-2 text-black/80">A group show exploring themes of transience and memory in the digital age. Featuring works by Anya Volkov, Kenji Tanaka, and more.</p>
                     <button className="mt-6 border border-black text-black hover:bg-black hover:text-white uppercase tracking-widest py-3 px-6 duration-300">
                        Learn More
                     </button>
                </div>
            </div>
        </section>

        <section className="py-20 md:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-wide text-black">
                    From The Collection
                </h2>
            </div>
            <InteractiveGallery />
        </section>

    </div>
  );
};

export default HomePage;