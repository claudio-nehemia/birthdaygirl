'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Heart, Music, ChevronLeft, ChevronRight, Cake, Sparkles, Gift } from 'lucide-react';

export default function BirthdayWebsite() {
  const [currentWish, setCurrentWish] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const [hearts, setHearts] = useState([]);
  const [fadeKey, setFadeKey] = useState(0);

  const wishes = [
    {
      title: "Cantik Cepat Lulus",
      text: "Semoga kamu bisa lulus dengan hasil yang memuaskan dan semua usaha keras kamu membuahkan hasil terbaik. Aku percaya kamu pasti bisa!"
    },
    {
      title: "Karir Cantik Cemerlang",
      text: "Semoga setelah lulus, cantik langsung dapat pekerjaan impian dengan karir yang cemerlang dan kesempatan berkembang yang luar biasa."
    },
    {
      title: "Cantik Sehat Selalu",
      text: "Semoga kamu selalu diberi kesehatan, baik fisik maupun mental, agar bisa mengejar semua mimpi-mimpi kamu dengan penuh energi."
    },
    {
      title: "Cantik Bahagia Selamanya",
      text: "Semoga setiap hari kamu dipenuhi kebahagiaan, tawa, dan hal-hal indah yang membuat hidup lebih bermakna."
    },
    {
      title: "Cantik Makin Sukses",
      text: "Semoga di usia yang baru ini, kamu makin sukses dalam segala hal yang kamu kerjakan dan semua rencana kamu berjalan lancar."
    },
    {
      title: "Berkat Berlimpah",
      text: "Semoga berkat kamu selalu lancar dan berlimpah, sehingga bisa mewujudkan semua keinginan dan membahagiakan orang-orang tersayang."
    },
    {
      title: "Hubungan Kita",
      text: "Semoga hubungan kita makin kuat, penuh cinta, pengertian, dan dukungan. Kita terus tumbuh bersama menjadi lebih baik."
    },
    {
      title: "Impian Terwujud",
      text: "Semoga semua impian dan cita-cita kamu terwujud satu per satu. Aku akan selalu ada untuk mendukung setiap langkah kamu."
    },
    {
      title: "Dekat dengan Tuhan Yesus",
      text: "Semoga kamu selalu didekatkan dengan Tuhan Yesus, diberi petunjuk, kekuatan, dan damai sejahtera dalam setiap aspek kehidupan kamu."
    }
  ];

  const photos = [
    '/photo1.jpeg',
    '/photo2.jpeg',
    '/photo3.jpeg',
    '/photo4.jpeg',
    '/photo5.jpeg',
    '/photo6.jpeg',
    '/photo7.jpeg',
    '/photo8.jpeg',
    '/photo9.jpeg',
    '/photo10.jpeg'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => [...prev, {
        id: Date.now() + Math.random(),
        left: Math.random() * 100,
        duration: 3 + Math.random() * 2
      }]);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHearts(prev => prev.slice(1));
    }, 5000);
    return () => clearTimeout(timer);
  }, [hearts]);

  // Autoplay music when component mounts
  useEffect(() => {
    const playAudio = async () => {
      if (audioRef.current) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.log('Autoplay prevented by browser:', error);
          // Autoplay might be blocked, user will need to click the button
        }
      }
    };
    
    playAudio();
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextWish = () => {
    setCurrentWish((prev) => (prev + 1) % wishes.length);
    setFadeKey(prev => prev + 1);
  };

  const prevWish = () => {
    setCurrentWish((prev) => (prev - 1 + wishes.length) % wishes.length);
    setFadeKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 overflow-hidden">
      {/* Floating Hearts Animation */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="fixed bottom-0 pointer-events-none z-10"
          style={{
            left: `${heart.left}%`,
            animation: `float ${heart.duration}s ease-in-out forwards`
          }}
        >
          <Heart className="text-pink-400 opacity-60" size={20} fill="currentColor" />
        </div>
      ))}

      {/* Music Player */}
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      <button
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 bg-white/20 backdrop-blur-md p-4 rounded-full hover:bg-white/30 transition-all duration-300 shadow-lg hover:scale-110"
      >
        <Music className={`text-white ${isPlaying ? 'animate-pulse' : ''}`} size={24} />
      </button>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex justify-center items-center gap-4 mb-6">
            <Sparkles className="text-yellow-300 animate-spin-slow" size={32} />
            <Cake className="text-pink-400 animate-bounce-slow" size={48} />
            <Sparkles className="text-yellow-300 animate-spin-slow" size={32} />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-bounce-slow">
            Happy Birthday!
          </h1>
          <p className="text-2xl md:text-3xl text-pink-200 font-light animate-fade-in-delay">
            For My Dearest Girlfriend ❤️
          </p>
        </div>

        {/* Photo Gallery Vertical */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white text-center mb-8 flex items-center justify-center gap-3">
              <Gift className="text-yellow-300 animate-bounce" />
              Kenangan Kita Bersama
            </h2>
            
            <div className="flex flex-col gap-6">
              {photos.map((photo, idx) => (
                <div
                  key={idx}
                  className="w-full aspect-[4/3] bg-gradient-to-br from-blue-500/20 to-pink-500/20 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 shadow-xl animate-slide-in"
                  style={{
                    animationDelay: `${idx * 0.1}s`
                  }}
                >
                  <img
                    src={photo}
                    alt={`Memory ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wishes Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="text-center mb-8">
              <Heart className="text-pink-400 mx-auto mb-4 animate-pulse" size={40} fill="currentColor" />
              <h2 className="text-3xl font-bold text-white">Wishes for You</h2>
            </div>

            <div className="relative px-12 md:px-16">
              <div className="min-h-[280px] md:min-h-[250px] flex items-center">
                <div key={fadeKey} className="w-full text-center animate-wish-fade">
                  <h3 className="text-2xl md:text-3xl font-bold text-pink-300 mb-6 px-4">
                    {wishes[currentWish].title}
                  </h3>
                  <p className="text-lg md:text-xl text-white leading-relaxed px-4">
                    {wishes[currentWish].text}
                  </p>
                </div>
              </div>

              {/* Wish Navigation */}
              <button
                onClick={prevWish}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-sm p-3 rounded-full hover:bg-white/50 hover:scale-110 transition-all duration-300 shadow-lg"
              >
                <ChevronLeft className="text-white" size={24} />
              </button>
              <button
                onClick={nextWish}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-sm p-3 rounded-full hover:bg-white/50 hover:scale-110 transition-all duration-300 shadow-lg"
              >
                <ChevronRight className="text-white" size={24} />
              </button>
            </div>

            {/* Wish Indicator */}
            <div className="flex justify-center gap-2 mt-8 flex-wrap">
              {wishes.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentWish(idx);
                    setFadeKey(prev => prev + 1);
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                    idx === currentWish ? 'bg-pink-400 w-8' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Footer Message */}
        <div className="text-center mt-16 text-white/80 text-lg animate-fade-in-delay">
          <p className="mb-2">Semoga hari spesial kamu penuh kebahagiaan sayangg</p>
          <p className="text-2xl text-pink-300 animate-pulse-slow">I Love You So Much and Endlessly ❤️</p>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-100vh) scale(1.5);
            opacity: 0;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-delay {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          50% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes wish-fade {
          0% {
            opacity: 0;
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-fade-in-delay {
          animation: fade-in-delay 1.5s ease-out;
        }

        .animate-slide-in {
          animation: slide-in 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-wish-fade {
          animation: wish-fade 0.4s ease-out;
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}