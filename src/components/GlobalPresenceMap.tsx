import { useState } from 'react';
import { PRESENCE_HUBS } from '../data/rengaData';
import { WORLD_MAP_PATHS } from '../data/worldMapPaths';

export function GlobalPresenceMap() {
  const [activeHub, setActiveHub] = useState<string>('kenya');

  return (
    <div className="gp-layout">
      <div className="gp-map-box">
        <svg
          className="world-map-svg"
          viewBox="0 0 950 620"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Renga Technologies Global Presence Map"
        >
          <g className="map-countries-layer">
            {WORLD_MAP_PATHS.map((country) => (
              <path
                key={country.id}
                id={`c-${country.id}`}
                className={country.footprint ? 'map-country footprint-region' : 'map-country'}
                d={country.d}
              >
                <title>{country.name}</title>
              </path>
            ))}
          </g>
          <g className="map-points-layer">
            {PRESENCE_HUBS.map((hub) => (
              <g
                key={hub.id}
                className={`presence-point${activeHub === hub.id ? ' is-active' : ''}`}
                tabIndex={0}
                onMouseEnter={() => setActiveHub(hub.id)}
                onFocus={() => setActiveHub(hub.id)}
                onClick={() => setActiveHub(hub.id)}
              >
                <circle className="point-pulse" cx={hub.x} cy={hub.y} r={4} />
                <circle className="point-dot" cx={hub.x} cy={hub.y} r={hub.primary ? 4.5 : 4} />
                <text className="point-name" x={hub.lx} y={hub.ly} textAnchor={hub.anchor}>
                  {hub.label}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div className="presence-list" aria-label="Our Presence Locations">
        {PRESENCE_HUBS.map((hub) => (
          <div
            key={hub.id}
            className={`presence-row${activeHub === hub.id ? ' is-active' : ''}`}
            onMouseEnter={() => setActiveHub(hub.id)}
            onClick={() => setActiveHub(hub.id)}
          >
            <strong>{hub.country}</strong>
            <span>{hub.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
