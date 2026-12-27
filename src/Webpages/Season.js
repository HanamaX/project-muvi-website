/* eslint-disable complexity */
import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import 'swiper/swiper-bundle.css'; // Import Swiper styles
import MovieProfile from '../components/MovieProfile';
import SeasonDeet from '../components/SeasonDeet';
import LoadingSpinner from '../components/Spinner';
import { getEpisode, EMBED_SANDBOX, setResume } from '../utils';
import List from '../components/List';
import MovieSeasonEpisodes from '../components/MovieSeasonEpisodes';
import { pageview } from '../ga';




const Season = () => {
    const location = useLocation();
    const { param, episodeNumber: selectedEpisodeNumber } = location.state || {}; // Destructure param from state
    const { query, zuery } = useParams();
    const [data, setData] = useState([]);
    const [isHeightTwiceWidth, setIsHeightTwiceWidth] = useState(false);
    const [centre, setCentre] = useState(0);
    const [activeMedia, setActiveMedia] = useState(null);
    const [selectedTrailer, setSelectedTrailer] = useState(null);
    const [selectedServer, setSelectedServer] = useState('server1');

       // Initialize Google Analytics
      useEffect(() => {
        pageview(window.location.pathname);
      }, []);

    // Check if the screen height is at least 1.5 times the screen width
    useEffect(() => {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        setIsHeightTwiceWidth(screenHeight >= 1.5 * screenWidth);
    }, []);

    // Fetch episode details based on query and zuery parameters
    useEffect(() => {
        const getDetail = async () => {
            const data = await getEpisode(query, zuery);
            setData(data.episodes);
        };

        getDetail();
    }, [query, zuery]);

    // Scroll to the top of the page when data changes
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [data, centre]);

    useEffect(() => {
        setActiveMedia(null);
        setSelectedTrailer(null);
        setSelectedServer('server1');
    }, [centre]);

    useEffect(() => {
        if (!data.length || selectedEpisodeNumber == null) return;
        const index = data.findIndex((ep) => ep.episode_number === selectedEpisodeNumber);
        if (index !== -1) {
            setCentre(index);
            setResume(param?.id ?? query, {
                season: data[index].season_number,
                episode: selectedEpisodeNumber,
            });
        }
    }, [data, selectedEpisodeNumber, param, query]);

    // Scroll to server selection when a watch movie or watch trailer is selected
    useEffect(() => {
        if (activeMedia != null) {
            window.scrollTo(0, window.innerHeight - (isHeightTwiceWidth ? 0 : 200));
        }
    }, [activeMedia, isHeightTwiceWidth]);

    // Return null if no data is available
    if (!data[0]) {
            return(
                <div className=" fixed bg-slate-950 flex items-center justify-center h-screen scrollbar-hide w-screen z-20">
                    <LoadingSpinner />
                </div>)

    }

    const getEpisodeEmbedSrc = (query, zuery, episodeNumber, server) => (
    server === 'server2'
        ? `https://www.2embed.cc/embedtv/${param?.id ?? query}&s=${zuery}&e=${episodeNumber}`
        : `https://vsembed.ru/embed/${param?.id ?? query}/${zuery}-${episodeNumber}`
);

const SeasonMediaPanel = ({ activeMedia, selectedServer, selectedTrailer, setSelectedTrailer, setSelectedServer, data, centre, isHeightTwiceWidth }) => {
    if (activeMedia === 'trailer') {
        return (
            <div className="px-2">
                <div className="mt-4 w-full space-y-4">
                    <div className="relative z-10 w-full whitespace-nowrap overflow-x-auto scrollbar-hide bg-slate-900/60 rounded-xl p-3">
                        {data[centre].videos?.results
                            ?.filter((trailer) => trailer.type === 'Trailer' || trailer.type === 'Teaser' || trailer.type === 'Recap')
                            ?.map((trailer, index) => (
                                <button
                                    key={trailer.key || index}
                                    type="button"
                                    className="inline-block mr-3 rounded-full bg-slate-800 px-4 py-2 text-amber-100"
                                    onClick={() => setSelectedTrailer(trailer)}
                                >
                                    {trailer.name}
                                </button>
                            ))}
                    </div>

                    {selectedTrailer ? (
                        <iframe
                            className={`w-full rounded-2xl h-[40vh] ${isHeightTwiceWidth ? 'md:h-[30vh]' : 'md:h-[50vh]'}`}
                            src={`https://www.youtube.com/embed/${selectedTrailer.key}`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            sandbox={EMBED_SANDBOX}
                            referrerPolicy="no-referrer"
                            scrolling="no"
                            allowFullScreen
                            title="Selected Episode Trailer"
                        />
                    ) : null}
                </div>
            </div>
        );
    }

    if (activeMedia === 'watch') {
        const embedSrc = getEpisodeEmbedSrc('tv', data[centre].season_number, data[centre].episode_number, selectedServer);

        return (
            <div className="px-2">
                <div className="mt-4 w-full space-y-4">
                    <div className="flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={() => setSelectedServer('server1')}
                            className={`rounded-full px-4 py-2 text-sm shadow-md transition-all ${selectedServer === 'server1' ? 'bg-amber-400 text-slate-900' : 'bg-slate-800 text-amber-100 hover:bg-slate-700'}`}
                        >
                            Server 1
                        </button>
                        <button
                            type="button"
                            onClick={() => setSelectedServer('server2')}
                            className={`rounded-full px-4 py-2 text-sm shadow-md transition-all ${selectedServer === 'server2' ? 'bg-amber-400 text-slate-900' : 'bg-slate-800 text-amber-100 hover:bg-slate-700'}`}
                        >
                            Server 2
                        </button>
                    </div>

                    {selectedServer ? (
                        <iframe
                            className={`w-full rounded-2xl h-[40vh] ${isHeightTwiceWidth ? 'md:h-[30vh]' : 'md:h-[50vh]'}`}
                            src={embedSrc}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            sandbox={selectedServer === 'server2' ? undefined : EMBED_SANDBOX}
                            referrerPolicy="no-referrer"
                            scrolling="no"
                            allowFullScreen
                            title="Episode Player"
                        />
                    ) : (
                        <div className="rounded-2xl bg-slate-900/60 p-6 text-amber-200 ring-1 ring-white/10 animate-bounce">
                            Choose a server to load the player.
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return null;
};
    
    return (
        <div className='w-full bg-gray-900'>
            <div className='relative w-full'>
                {/* Background image applied to parent with pseudo-element for opacity */}
                <div
                    className={`relative w-full ${isHeightTwiceWidth ? 'min-h-screen md:min-h-[50vh]' : 'min-h-screen'} bg-cover bg-center`}
                    style={{
                        backgroundImage: `url('https://image.tmdb.org/t/p/original${data[centre].still_path}')`,
                    }}
                >
                    {/* Overlay for opacity */}
                    <div className="absolute inset-0 bg-gray-900 opacity-40"></div>

                    {/* Content */}
                    <div className="relative z-10">
                        <SeasonDeet
                            movie={data[centre]}
                            parent={param}
                            activeMedia={activeMedia}
                            selectedServer={selectedServer}
                            onToggleWatch={() => {
                                setSelectedServer(null);
                                setActiveMedia(activeMedia === 'watch' ? null : 'watch');
                            }}
                            onToggleTrailer={() => setActiveMedia(activeMedia === 'trailer' ? null : 'trailer')}
                            onSelectServer={setSelectedServer}
                        />
                    </div>
                </div>
            </div>

            <SeasonMediaPanel
                activeMedia={activeMedia}
                selectedServer={selectedServer}
                selectedTrailer={selectedTrailer}
                setSelectedTrailer={setSelectedTrailer}
                setSelectedServer={setSelectedServer}
                data={data}
                centre={centre}
                isHeightTwiceWidth={isHeightTwiceWidth}
            />

            {/* Section to show available episodes */}
            <div className="mt-16 pt-8 border-t border-slate-700 flex flex-col md:flex-row gap-4">
                {/* Left: Episode List */}
                <div className="w-full md:w-1/2">
                    <h1 className='text-amber-300 ml-2 font-serif font-extralight text-[5vw] md:text-[2vw]'>Episodes</h1>
                    <div className="relative z-10 w-full py-6 overflow-x-auto scrollbar-hide">
                        <div 
                            className="absolute left-1/2 top-12 h-36 -translate-x-1/2 rounded-full border-t border-slate-600/40 pointer-events-none" 
                            style={{ width: `${Math.max(160, data.length * 30)}%` }}
                        ></div>
                        <div className="relative flex items-end gap-4 px-4 pb-8 snap-x snap-mandatory">
                            {data.map((movie, index) => {
                                const isReleased = movie.air_date && new Date(movie.air_date) >= new Date() ? false : true;
                                return (
                                    <div
                                        key={movie.id}
                                        className="snap-center cursor-pointer"
                                        onClick={isReleased ? () => { setCentre(index); setResume(param?.id ?? query, { season: data[index].season_number, episode: data[index].episode_number }); } : undefined}
                                    >
                                        <MovieProfile movie={movie} isReleased={isReleased} type="EPISODE" episodeNumber={index + 1} />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Right: Episode Table */}
                <div className="w-full px-3 md:max-w-[48%]">
                    <MovieSeasonEpisodes tvId={query} seasonNumber={zuery} parent={param} />
                </div>
            </div>

            {/* Section to show cast */}
            {data[centre].guest_stars && data[centre].guest_stars.length > 0 ? (
                <div className="mt-8">
                    <h1 className='text-cyan-500 ml-2 font-serif font-extralight text-[5vw] md:text-[2vw]'>Cast</h1>
                    <div className="relative z-10 w-full whitespace-nowrap overflow-x-auto scrollbar-hide flex flex-row">
                        {data[centre].guest_stars.map((movie) => (
                            <div key={movie.id} className="p-2">
                                <MovieProfile movie={movie} type="CAST" />
                            </div>
                        ))}
                    </div>
                </div>
            ) : null}

            {/* Uncomment this section if you want to show a list of recommended items */}
            <div>
                <List items={param?.seasons || []} head={`Seasons`} parent={param} />
            </div>
        </div>
    );
};

export default Season;