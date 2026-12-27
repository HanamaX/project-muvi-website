import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEpisode, setResume } from '../utils'; // Assuming src/utils.js is accessible

/**
 * Component to display episodes for a given season of a TV show.
 * Rows navigate to the season details page with the clicked episode selected.
 * @param {object} props - Component props
 * @param {string} props.tvId - The ID of the TV show.
 * @param {string} props.seasonNumber - The season number to fetch episodes for.
 * @param {object} [props.parent] - The parent show passed through router state.
 */
const MovieSeasonEpisodes = ({ tvId, seasonNumber, parent }) => {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadEpisodes = async () => {
      setLoading(true);
      setError(null);
      try {
        // Call the utility function to fetch episode data
        const data = await getEpisode(tvId, seasonNumber);
        setEpisodes(data.episodes || []); // Assuming the API response has an 'episodes' array
      } catch (err) {
        console.error("Error fetching episode data:", err);
        setError("Failed to load episode data.");
      } finally {
        setLoading(false);
      }
    };

    loadEpisodes();
  }, [tvId, seasonNumber]);

  if (loading) {
    return <div className="text-center py-10 text-amber-400">Loading season episodes...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">Error: {error}</div>;
  }

  if (episodes.length === 0) {
    return <div className="text-center py-10 text-gray-400">No episodes found for this season.</div>;
  }

  const isReleased = (episode) => !episode.air_date || new Date(episode.air_date) <= new Date();

  const handleSelectEpisode = (episode) => {
    if (!isReleased(episode)) return;
    setResume(tvId, { season: seasonNumber, episode: episode.episode_number });
    navigate(`/season/${tvId}/${seasonNumber}`, {
      state: { param: parent, episodeNumber: episode.episode_number },
    });
  };

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-xl border border-gray-700">
      {/* Static Section Title - Stays visible when scrolling */}
      <h3 id="episode-header" className="mb-4 border-b border-gray-700 pb-2 text-xl font-bold text-amber-400">Episodes for Season {seasonNumber}</h3>

      {/* Main Scrollable Table Container: Handles both horizontal and vertical scrolling */}
      <div className="overflow-x-auto overflow-y-scroll max-h-[35vh]">
        <table className="min-w-full divide-y divide-gray-700">
          {/* Thead must be sticky within the scroll container */}
          <thead className="bg-gray-700 sticky top-0 z-10">
            <tr className='sticky'>
              <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Episode</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Air Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          {/* Thead must be contained in a div to work correctly with sticky positioning when scrollable */}
          <tbody className="min-w-full divide-y divide-gray-700">
            {episodes.map((episode) => {
              const released = isReleased(episode);
              return (
                <tr
                  key={episode.episode_number}
                  onClick={() => handleSelectEpisode(episode)}
                  className={`${released ? 'cursor-pointer hover:bg-gray-600/60' : 'cursor-not-allowed opacity-60'}`}
                  title={released ? `View S${seasonNumber} E${episode.episode_number} details` : 'Not yet released'}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                    {episode.episode_number}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{episode.air_date || 'TBA'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 inline-flex text-xs leading-5 font-semibold rounded-full ${released ? 'bg-green-600 text-white' : 'bg-amber-600 text-white'}`}>
                      {released ? 'Released' : 'Not Released'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MovieSeasonEpisodes;
