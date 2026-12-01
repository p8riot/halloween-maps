/* Research-backed Wiki. Source confidence and patch limitations are disclosed per article. */
window.HTGWikiData = {
  "version": 3,
  "entries": [
    {
      "id": "item-spawns",
      "title": "Item Spawns",
      "category": "Items",
      "type": "Spawn information",
      "summary": "Tagged direct spawners and searchable objects are different types of location. Loot varies by match.",
      "details": [
        "Tagged escape-supply sources identify positive-weight item pools in exported game files. A marked location does not guarantee that item in a particular match.",
        "Searchable locations are shown in a separate optional map layer. Their exact loot pools and escape-item eligibility have not been verified.",
        "Searchable furniture and vehicles may contain useful items. A searchable-object icon does NOT mean the object contains an Escape Key, Fuse, or any specific supply.",
        "Use the Maps filters to distinguish source-confirmed tagged spawners from searchable objects. Spawn activity and loot can vary from match to match.",
        "The companion records 351 tagged escape-supply sources and 521 searchable objects. The separate dynamic loot configuration has 49 rows. These systems must not be added together as guaranteed item totals."
      ],
      "tags": [
        "spawn",
        "gas",
        "bolt cutters",
        "keys",
        "fuse"
      ],
      "related": [
        "gas-can-spawns",
        "bolt-cutters",
        "sedan-key",
        "fuse",
        "map-possible-locations",
        "items-possible-spawns",
        "dynamic-loot-guide"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "gamefiles-130"
      ]
    },
    {
      "id": "gas-can-spawns",
      "title": "Gas-Can Spawns",
      "category": "Maps",
      "type": "Spawn information",
      "summary": "The map shows positively tagged possible gas-can sources, not a fixed amount available per match.",
      "details": [
        "Gas-can markers show source-backed possible locations, not a guarantee of activation or exact quantity.",
        "A match may also contain searchable objects with unknown contents. The current source audit cannot establish their Gas Can eligibility.",
        "The configured dynamic Gas Can count is 2–3; this is not the total number present in a match."
      ],
      "tags": [
        "gas",
        "spawn",
        "overlay",
        "maps"
      ],
      "related": [
        "gasoline",
        "item-spawns",
        "dynamic-loot-guide"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "gamefiles-130"
      ]
    },
    {
      "id": "gate-1",
      "title": "Escape Gate 1 (variant reference)",
      "category": "Escapes",
      "type": "Gate variant",
      "summary": "Gate obstacles vary: fuse box, padlock, and boards or overgrowth are supported by the default lock layers.",
      "details": [
        "The gate blueprint contains a fuse box and padlock layer, and a layer with boards, overgrowth or both. A fuse and a matching key or cutters may be needed.",
        "Older reference: fuse, foliage and a compatible lock. These are historical examples only, not a current recipe.",
        "Clear the actual obstructions and follow the interaction prompts. Older numbered recipes are examples, not fixed assignments to numbered map markers. The exact live selection is unverified."
      ],
      "tags": [
        "gate",
        "fuse",
        "foliage",
        "escape key",
        "bolt cutters"
      ],
      "related": [
        "fuse",
        "escape-key",
        "bolt-cutters",
        "gate-2",
        "gate-3",
        "map-possible-locations"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "gate-2",
      "title": "Escape Gate 2 (variant reference)",
      "category": "Escapes",
      "type": "Gate variant",
      "summary": "Gate obstacles vary: fuse box, padlock, and boards or overgrowth are supported by the default lock layers.",
      "details": [
        "The gate blueprint contains a fuse box and padlock layer, and a layer with boards, overgrowth or both. A fuse and a matching key or cutters may be needed.",
        "Older reference: fuse, boards and a compatible lock. These are historical examples only, not a current recipe.",
        "Clear the actual obstructions and follow the interaction prompts. Older numbered recipes are examples, not fixed assignments to numbered map markers. The exact live selection is unverified."
      ],
      "tags": [
        "gate",
        "fuse",
        "boards",
        "weapon",
        "escape key",
        "bolt cutters"
      ],
      "related": [
        "fuse",
        "escape-key",
        "bolt-cutters",
        "gate-1",
        "gate-3",
        "map-possible-locations"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "gate-3",
      "title": "Escape Gate 3 (variant reference)",
      "category": "Escapes",
      "type": "Gate variant",
      "summary": "Gate obstacles vary: fuse box, padlock, and boards or overgrowth are supported by the default lock layers.",
      "details": [
        "The gate blueprint contains a fuse box and padlock layer, and a layer with boards, overgrowth or both. A fuse and a matching key or cutters may be needed.",
        "Older reference: fuse and a compatible lock without another listed obstruction. These are historical examples only, not a current recipe.",
        "Clear the actual obstructions and follow the interaction prompts. Older numbered recipes are examples, not fixed assignments to numbered map markers. The exact live selection is unverified."
      ],
      "tags": [
        "gate",
        "fuse",
        "escape key",
        "bolt cutters"
      ],
      "related": [
        "fuse",
        "escape-key",
        "bolt-cutters",
        "gate-1",
        "gate-2",
        "map-possible-locations"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "cellar-1",
      "title": "Cellar Door 1 (variant reference)",
      "category": "Escapes",
      "type": "Cellar variant",
      "summary": "Storm Cellar obstacles can include chains or padlocks, boards and overgrowth.",
      "details": [
        "The default cellar layers contain a chain or padlock variant, boards, and an overgrowth option. Use the matching tool for the obstacle shown; do not assume a fixed combination.",
        "Older reference: a lock without another listed obstruction. These are historical examples only, not a current recipe.",
        "Older numbered recipes are examples, not fixed assignments to numbered map markers. The exact live selection is unverified."
      ],
      "tags": [
        "cellar",
        "bolt cutters",
        "lock"
      ],
      "related": [
        "bolt-cutters",
        "cellar-2",
        "cellar-3",
        "escape-key",
        "map-possible-locations"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "cellar-2",
      "title": "Cellar Door 2 (variant reference)",
      "category": "Escapes",
      "type": "Cellar variant",
      "summary": "Storm Cellar obstacles can include chains or padlocks, boards and overgrowth.",
      "details": [
        "The default cellar layers contain a chain or padlock variant, boards, and an overgrowth option. Use the matching tool for the obstacle shown; do not assume a fixed combination.",
        "Older reference: boards and a lock. These are historical examples only, not a current recipe.",
        "Older numbered recipes are examples, not fixed assignments to numbered map markers. The exact live selection is unverified."
      ],
      "tags": [
        "cellar",
        "boards",
        "sharp weapon",
        "bolt cutters"
      ],
      "related": [
        "bolt-cutters",
        "cellar-1",
        "cellar-3",
        "escape-key",
        "map-possible-locations"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "cellar-3",
      "title": "Cellar Door 3 (variant reference)",
      "category": "Escapes",
      "type": "Cellar variant",
      "summary": "Storm Cellar obstacles can include chains or padlocks, boards and overgrowth.",
      "details": [
        "The default cellar layers contain a chain or padlock variant, boards, and an overgrowth option. Use the matching tool for the obstacle shown; do not assume a fixed combination.",
        "Older reference: foliage and a lock. These are historical examples only, not a current recipe.",
        "Older numbered recipes are examples, not fixed assignments to numbered map markers. The exact live selection is unverified."
      ],
      "tags": [
        "cellar",
        "foliage",
        "bolt cutters"
      ],
      "related": [
        "bolt-cutters",
        "cellar-1",
        "cellar-2",
        "escape-key",
        "map-possible-locations"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "broken-sedan",
      "title": "Broken Sedan Escape",
      "category": "Escapes",
      "type": "Vehicle escape",
      "summary": "Repairable civilian sedans require a Sedan Key, fuel and a Repair Kit.",
      "details": [
        "The map records 49 possible sedan starting positions, not 49 active cars.",
        "Check the car prompts for the required repair, fuel and starting interactions. Vehicle departure records identify separate route areas rather than more cars.",
        "Patch 1.3.0 fixes the repeated-key problem after a repaired vehicle takes damage and the repair minigame speed-up after consecutive successes."
      ],
      "tags": [
        "sedan",
        "car",
        "keys",
        "gasoline",
        "repair kit"
      ],
      "related": [
        "sedan-key",
        "gasoline",
        "repair-kit",
        "map-possible-locations"
      ],
      "evidenceStatus": "patch_1_3_0_legacy_details_review",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "police-car",
      "title": "Police Car",
      "category": "Police",
      "type": "Vehicle",
      "summary": "A police car requires the specific Police Car Key matched to that vehicle, not any police key.",
      "details": [
        "Police cars enter through the police-response system; they are not treated as fixed match-start map markers.",
        "A Police Car Key only unlocks and starts its matching police car. A key for one police car cannot be used with an unrelated police car.",
        "The map excludes police car and police-key pins to avoid suggesting their locations are fixed before a match.",
        "Police-car keys are tied to the correct police vehicle; do not assume every key works with every police car.",
        "The optional ordinary Station Wagon layer is separate from police-response vehicles and does not identify police vehicle or key spawns."
      ],
      "tags": [
        "police",
        "car",
        "keys"
      ],
      "related": [
        "police-car-keys",
        "police-response",
        "station-wagon-guide"
      ],
      "evidenceStatus": "legacy_guide_review_pending",
      "sourceIds": [
        "gamefiles-130"
      ]
    },
    {
      "id": "police-response",
      "title": "Police Arrival Trigger",
      "category": "Police",
      "type": "Mechanic",
      "summary": "Police can spawn after they have been called to investigate and officers then find a body or see Michael.",
      "details": [
        "Police spawn when officers find a body or see Michael.",
        "Police must already have been called to investigate.",
        "The optional ordinary Station Wagon layer is separate from police-response vehicles and does not identify police vehicle or key spawns."
      ],
      "tags": [
        "police",
        "body",
        "michael",
        "investigate"
      ],
      "related": [
        "police-car",
        "police-car-keys",
        "station-wagon-guide"
      ],
      "evidenceStatus": "legacy_guide_review_pending",
      "sourceIds": [
        "gamefiles-130"
      ]
    },
    {
      "id": "map-target-markers",
      "title": "Map Target Markers",
      "category": "Maps",
      "type": "Map legend",
      "summary": "Resident and Special Target discoveries are gameplay-dependent; this companion map does not track them live.",
      "details": [
        "Resident and Special Target discovery changed with the October 27 update. Proximity, conversation and Michael’s Bloodthirst can affect discovery, depending on the role.",
        "The map does not show live target locations or automatically detect which characters are present in your match.",
        "The November update increases Resident and Special Target spawn variation. The companion does not assign characters to individual AI start positions; current match discoveries remain the authoritative guide."
      ],
      "tags": [
        "special targets",
        "residents",
        "map markers"
      ],
      "related": [
        "gas-can-spawns",
        "resident-types-guide"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "fuse",
      "title": "Fuse",
      "category": "Items",
      "type": "Escape item",
      "summary": "The Fuse is used for gate escapes.",
      "details": [
        "Used for the fuse-box layer of a gate escape. Check the active exit.",
        "The companion does not have verified Fuse pickup coordinates. Other loot mechanisms may supply them."
      ],
      "tags": [
        "fuse",
        "gate",
        "escape item"
      ],
      "related": [
        "gate-1",
        "gate-2",
        "gate-3",
        "item-spawns"
      ],
      "evidenceStatus": "gamefiles_130_spawn_sources_unknown",
      "sourceIds": [
        "gamefiles-130"
      ]
    },
    {
      "id": "bolt-cutters",
      "title": "Bolt Cutters",
      "category": "Items",
      "type": "Escape item",
      "summary": "Cutters can remove chains or compatible locks on cellar, gate and sewer escapes. They are scarcer and less durable in patch 1.3.0.",
      "details": [
        "Inspect the exit prompts to decide whether cutters or a matching key are needed.",
        "The updated dynamic loot table specifies one Bolt Cutters entry; this is a configured count for that system, not the total per match. Other sources can exist.",
        "Tagged candidate sources are optional on the maps. Searchable container contents remain unknown."
      ],
      "tags": [
        "bolt cutters",
        "cellar",
        "gate",
        "tool"
      ],
      "related": [
        "cellar-1",
        "cellar-2",
        "cellar-3",
        "gate-1",
        "gate-2",
        "gate-3",
        "item-spawns",
        "sewer-escape",
        "dynamic-loot-guide"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "escape-key",
      "title": "Escape / Padlock Key",
      "category": "Items",
      "type": "Escape item",
      "summary": "A matching Escape / Padlock Key can be used on compatible escape locks.",
      "details": [
        "Some cellar, gate and Sewer Hatch configurations use padlocks. Check whether the prompt accepts a matching key or cutters.",
        "Chain locks require cutters rather than a padlock key. The in-game map no longer shows Escape Key icons while you carry the key."
      ],
      "tags": [
        "escape key",
        "padlock key",
        "gate",
        "cellar"
      ],
      "related": [
        "gate-1",
        "gate-2",
        "gate-3",
        "bolt-cutters",
        "sewer-escape"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "sedan-key",
      "title": "Sedan Key",
      "category": "Items",
      "type": "Escape item",
      "summary": "The Sedan Key is used for the main car escape.",
      "details": [
        "Used for the main civilian car escape. The map shows tagged possible sources rather than guaranteed pickups.",
        "The dynamic loot table configures 2–3 Sedan Keys; other systems may supply them. Searchable container contents are not verified."
      ],
      "tags": [
        "sedan",
        "car",
        "keys",
        "escape"
      ],
      "related": [
        "broken-sedan",
        "gasoline",
        "repair-kit",
        "item-spawns",
        "dynamic-loot-guide"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "gamefiles-130"
      ]
    },
    {
      "id": "gasoline",
      "title": "Gasoline",
      "category": "Items",
      "type": "Escape item",
      "summary": "Gasoline is used for the main car escape.",
      "details": [
        "Fuel for the civilian sedan escape.",
        "The dynamic loot table configures 2–3 Gas Cans, not a guaranteed match total. Direct tagged sources are separate from that system."
      ],
      "tags": [
        "gasoline",
        "gas",
        "car",
        "escape"
      ],
      "related": [
        "broken-sedan",
        "gas-can-spawns",
        "sedan-key",
        "repair-kit",
        "dynamic-loot-guide"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "gamefiles-130"
      ]
    },
    {
      "id": "repair-kit",
      "title": "Repair Kit",
      "category": "Items",
      "type": "Tool",
      "summary": "The Repair Kit is used for the main car escape and other repair interactions.",
      "details": [
        "Used to repair the civilian escape sedan. Follow the prompt for other repair interactions.",
        "The dynamic loot table configures 9–12 Repair Kits, not a guaranteed match total. Tagged candidate sources are available as a separate map layer."
      ],
      "tags": [
        "repair kit",
        "car",
        "radio",
        "phone",
        "power box"
      ],
      "related": [
        "broken-sedan",
        "sedan-key",
        "gasoline",
        "dynamic-loot-guide"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "gamefiles-130"
      ]
    },
    {
      "id": "police-car-keys",
      "title": "Police Car Keys",
      "category": "Items",
      "type": "Key item",
      "summary": "Each Police Car Key is vehicle-specific. It will not operate every police car.",
      "details": [
        "Find the police key corresponding to the particular police car you wish to use.",
        "These keys do not represent match-start map pickups; their locations are not displayed on the interactive maps.",
        "The Sedan Key for the repairable civilian escape car is a different item and remains eligible for optional map candidate pins.",
        "Police-car keys are tied to the correct police vehicle; do not assume every key works with every police car."
      ],
      "tags": [
        "police",
        "car",
        "keys"
      ],
      "related": [
        "police-car",
        "police-response"
      ],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "flare-gun",
      "title": "Flare Gun",
      "category": "Items",
      "type": "Utility",
      "summary": "A police-related utility item; its precise current Police Presence effect has not been verified.",
      "details": [
        "Older guides report an immediate police tier increase, but subsequent balance changes make that fixed value uncertain. Check current prompts."
      ],
      "tags": [
        "flare gun",
        "police",
        "tier"
      ],
      "related": [
        "police-response"
      ],
      "evidenceStatus": "balance_recheck_required",
      "sourceIds": []
    },
    {
      "id": "health-spray",
      "title": "Health Spray",
      "category": "Items",
      "type": "Healing",
      "summary": "Health Spray heals you.",
      "details": [
        "Heals you."
      ],
      "tags": [
        "health",
        "heal",
        "spray"
      ],
      "related": [
        "first-aid-kit"
      ],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "first-aid-kit",
      "title": "First Aid Kit",
      "category": "Items",
      "type": "Healing",
      "summary": "The First Aid Kit heals you and has 3 charges.",
      "details": [
        "Heals you.",
        "3 charges."
      ],
      "tags": [
        "health",
        "heal",
        "first aid",
        "charges"
      ],
      "related": [
        "health-spray"
      ],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "brass-lantern",
      "title": "Brass Lantern",
      "category": "Items",
      "type": "Utility",
      "summary": "The Brass Lantern is a light-based utility item that affects Myers while he is within its light.",
      "details": [
        "Affects Myers while he is within the light around the holder."
      ],
      "tags": [
        "lantern",
        "light",
        "myers"
      ],
      "related": [],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "pocket-butterfly-knife",
      "title": "Pocket / Butterfly Knife",
      "category": "Items",
      "type": "Defense",
      "summary": "The Pocket / Butterfly Knife counters Myers' grab.",
      "details": [
        "Counters Myers' grab."
      ],
      "tags": [
        "knife",
        "grab",
        "myers"
      ],
      "related": [
        "ice-pick",
        "ancient-amulet"
      ],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "ancient-amulet",
      "title": "Ancient Amulet",
      "category": "Items",
      "type": "Defense",
      "summary": "The Ancient Amulet is a defensive item that counters a Myers grab.",
      "details": [
        "Counters a Myers grab."
      ],
      "tags": [
        "amulet",
        "grab",
        "myers"
      ],
      "related": [
        "pocket-butterfly-knife",
        "ice-pick"
      ],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "ice-pick",
      "title": "Ice Pick",
      "category": "Items",
      "type": "Defense",
      "summary": "The Ice Pick counters Myers' grab.",
      "details": [
        "Counters Myers' grab."
      ],
      "tags": [
        "ice pick",
        "grab",
        "myers"
      ],
      "related": [
        "pocket-butterfly-knife",
        "ancient-amulet"
      ],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "fragile-hourglass",
      "title": "Fragile Hourglass",
      "category": "Items",
      "type": "Utility",
      "summary": "A utility item.",
      "details": [],
      "tags": [
        "hourglass",
        "utility"
      ],
      "related": [],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "road-flare",
      "title": "Road Flare",
      "category": "Items",
      "type": "Stun item",
      "summary": "The Road Flare stuns Myers.",
      "details": [
        "Stuns Myers."
      ],
      "tags": [
        "road flare",
        "stun",
        "myers"
      ],
      "related": [
        "firecrackers",
        "flashlight"
      ],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "firecrackers",
      "title": "Firecrackers",
      "category": "Items",
      "type": "Stun item",
      "summary": "Firecrackers stun Myers.",
      "details": [
        "Stuns Myers."
      ],
      "tags": [
        "firecrackers",
        "stun",
        "myers"
      ],
      "related": [
        "road-flare",
        "flashlight"
      ],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "flashlight",
      "title": "Flashlight",
      "category": "Items",
      "type": "Stun item",
      "summary": "The Flashlight stuns Myers.",
      "details": [
        "Stuns Myers."
      ],
      "tags": [
        "flashlight",
        "stun",
        "myers"
      ],
      "related": [
        "road-flare",
        "firecrackers"
      ],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "joint",
      "title": "Joint",
      "category": "Items",
      "type": "Consumable",
      "summary": "The Joint heightens your senses and highlights key items or residents.",
      "details": [
        "Heightens your senses.",
        "Highlights key items or residents."
      ],
      "tags": [
        "joint",
        "senses",
        "items",
        "residents"
      ],
      "related": [
        "beer",
        "soda",
        "map-target-markers"
      ],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "beer",
      "title": "Beer",
      "category": "Items",
      "type": "Consumable",
      "summary": "Beer completely gets rid of fear and calms you down.",
      "details": [
        "Completely gets rid of fear.",
        "Calms you down.",
        "As of game patch 1.3.0, Beer as a starting item unlocks at Eric Dunn level 15."
      ],
      "tags": [
        "beer",
        "fear",
        "calm"
      ],
      "related": [
        "joint",
        "soda"
      ],
      "evidenceStatus": "patch_1_3_0_legacy_effect_review",
      "sourceIds": [
        "official-130"
      ]
    },
    {
      "id": "soda",
      "title": "Soda",
      "category": "Items",
      "type": "Consumable",
      "summary": "Soda replenishes stamina.",
      "details": [
        "Replenishes stamina."
      ],
      "tags": [
        "soda",
        "stamina"
      ],
      "related": [
        "joint",
        "beer"
      ],
      "evidenceStatus": "legacy_guide_review_pending"
    },
    {
      "id": "map-east-haddonfield",
      "title": "East Haddonfield",
      "category": "Maps",
      "type": "Map",
      "summary": "22 possible escape-start sites, plus separate departure areas, supplies and optional utility locations.",
      "details": [
        "Storm cellar sites: 6.",
        "Escape gates: 1.",
        "Possible parked civilian escape sedans: 10.",
        "Sewer Hatch entrances: 5.",
        "Vehicle departure records (not parked cars): 3.",
        "Tagged possible escape-supply sources: 54.",
        "Searchable-object positions with unknown contents: 107.",
        "Optional candidate locations: 11 bicycles, 7 station wagons, 12 CB Radios. Enable each layer in map customization.",
        "The game chooses active locations per match; these are possible positions, not a live map. Room-level placement and live visual alignment have not been confirmed.",
        "Realistic maps have no generated grid. Paper maps retain the grid already printed on the artwork."
      ],
      "tags": [
        "East Haddonfield",
        "map",
        "escapes",
        "addresses",
        "streets",
        "grid"
      ],
      "related": [
        "gas-can-spawns",
        "sewer-escape",
        "bicycle-guide",
        "station-wagon-guide",
        "cb-radio-guide"
      ],
      "evidenceStatus": "gamefiles_130_source_only_live_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "map-haddonfield-heights",
      "title": "Haddonfield Heights",
      "category": "Maps",
      "type": "Map",
      "summary": "23 possible escape-start sites, plus separate departure areas, supplies and optional utility locations.",
      "details": [
        "Storm cellar sites: 9.",
        "Escape gates: 3.",
        "Possible parked civilian escape sedans: 9.",
        "Sewer Hatch entrances: 2.",
        "Vehicle departure records (not parked cars): 6.",
        "Tagged possible escape-supply sources: 23.",
        "Searchable-object positions with unknown contents: 177.",
        "Optional candidate locations: 14 bicycles, 6 station wagons, 11 CB Radios. Enable each layer in map customization.",
        "The game chooses active locations per match; these are possible positions, not a live map. Room-level placement and live visual alignment have not been confirmed.",
        "Realistic maps have no generated grid. Paper maps retain the grid already printed on the artwork."
      ],
      "tags": [
        "Haddonfield Heights",
        "map",
        "escapes",
        "addresses",
        "streets",
        "grid"
      ],
      "related": [
        "gas-can-spawns",
        "sewer-escape",
        "bicycle-guide",
        "station-wagon-guide",
        "cb-radio-guide"
      ],
      "evidenceStatus": "gamefiles_130_source_only_live_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "map-haddonfield-town-center",
      "title": "Haddonfield Town Center",
      "category": "Maps",
      "type": "Map",
      "summary": "18 possible escape-start sites, plus separate departure areas, supplies and optional utility locations.",
      "details": [
        "Storm cellar sites: 3.",
        "Escape gates: 1.",
        "Possible parked civilian escape sedans: 7.",
        "Sewer Hatch entrances: 7.",
        "Vehicle departure records (not parked cars): 8.",
        "Tagged possible escape-supply sources: 8.",
        "Searchable-object positions with unknown contents: 95.",
        "Optional candidate locations: 11 bicycles, 5 station wagons, 12 CB Radios. Enable each layer in map customization.",
        "The game chooses active locations per match; these are possible positions, not a live map. Room-level placement and live visual alignment have not been confirmed.",
        "Realistic maps have no generated grid. Paper maps retain the grid already printed on the artwork."
      ],
      "tags": [
        "Haddonfield Town Center",
        "map",
        "escapes",
        "addresses",
        "streets",
        "grid"
      ],
      "related": [
        "gas-can-spawns",
        "sewer-escape",
        "bicycle-guide",
        "station-wagon-guide",
        "cb-radio-guide"
      ],
      "evidenceStatus": "gamefiles_130_source_only_live_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "map-orange-grove-estates",
      "title": "Orange Grove Estates",
      "category": "Maps",
      "type": "Map",
      "summary": "24 possible escape-start sites, plus separate departure areas, supplies and optional utility locations.",
      "details": [
        "Storm cellar sites: 4.",
        "Escape gates: 3.",
        "Possible parked civilian escape sedans: 11.",
        "Sewer Hatch entrances: 6.",
        "Vehicle departure records (not parked cars): 4.",
        "Tagged possible escape-supply sources: 162.",
        "Searchable-object positions with unknown contents: 11.",
        "Optional candidate locations: 11 bicycles, 3 station wagons, 11 CB Radios. Enable each layer in map customization.",
        "The game chooses active locations per match; these are possible positions, not a live map. Room-level placement and live visual alignment have not been confirmed.",
        "Realistic maps have no generated grid. Paper maps retain the grid already printed on the artwork."
      ],
      "tags": [
        "Orange Grove Estates",
        "map",
        "escapes",
        "addresses",
        "streets",
        "grid"
      ],
      "related": [
        "gas-can-spawns",
        "sewer-escape",
        "bicycle-guide",
        "station-wagon-guide",
        "cb-radio-guide"
      ],
      "evidenceStatus": "gamefiles_130_source_only_live_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "police-wagon",
      "title": "Police Wagon",
      "category": "Police",
      "type": "Escape method",
      "summary": "The police wagon is a police-response escape option, not a guaranteed match-start map location.",
      "details": [
        "Follow the match’s police-response mechanics to use a police wagon when it becomes available.",
        "Police wagons are not marked as fixed starting locations in the companion maps.",
        "Exact wagon requirements vary with gameplay and are not presented as a conventional item checklist.",
        "The optional ordinary Station Wagon layer is separate from police-response vehicles and does not identify police vehicle or key spawns."
      ],
      "tags": [
        "police",
        "wagon",
        "escape",
        "vehicle"
      ],
      "related": [
        "police-response",
        "police-car",
        "station-wagon-guide"
      ],
      "evidenceStatus": "legacy_guide_review_pending",
      "sourceIds": [
        "gamefiles-130"
      ]
    },
    {
      "id": "tower-farm-sewer",
      "title": "Tower Farm Sewer / Storm Drain Escape",
      "category": "Escapes",
      "type": "New escape route",
      "summary": "Tower Farm retains nine possible Sewer Hatch entrances; the same escape type now appears on the other four maps.",
      "details": [
        "Tower Farm introduced the sewer route in the October 27 update. Nine candidate positions remain in the updated map data.",
        "See the general Sewer Hatch guide for the current default obstacle types and use the in-game prompts."
      ],
      "tags": [
        "tower farm",
        "storm drain",
        "sewer",
        "map",
        "escape"
      ],
      "related": [
        "item-spawns",
        "sewer-escape",
        "map-tower-farm"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified",
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ]
    },
    {
      "id": "map-tower-farm",
      "title": "Tower Farm",
      "category": "Maps",
      "type": "Map guide",
      "summary": "28 possible escape-start sites, plus separate departure areas, supplies and optional utility locations.",
      "details": [
        "Storm cellar sites: 7.",
        "Escape gates: 0.",
        "Possible parked civilian escape sedans: 12.",
        "Sewer Hatch entrances: 9.",
        "Vehicle departure records (not parked cars): 3.",
        "Tagged possible escape-supply sources: 104.",
        "Searchable-object positions with unknown contents: 131.",
        "Optional candidate locations: 11 bicycles, 7 station wagons, 14 CB Radios. Enable each layer in map customization.",
        "The game chooses active locations per match; these are possible positions, not a live map. Room-level placement and live visual alignment have not been confirmed.",
        "Realistic maps have no generated grid. Paper maps retain the grid already printed on the artwork."
      ],
      "related": [
        "sewer-escape",
        "map-possible-locations",
        "scythe-weapon",
        "bicycle-guide",
        "station-wagon-guide",
        "cb-radio-guide"
      ],
      "tags": [
        "tower farm",
        "map",
        "farm",
        "storm drain",
        "scythe"
      ],
      "sourceIds": [
        "official-120",
        "official-farm",
        "gamefiles",
        "official-130",
        "gamefiles-130"
      ],
      "evidenceStatus": "gamefiles_130_source_only_live_unverified"
    },
    {
      "id": "map-possible-locations",
      "title": "Possible Locations vs Active Match Escapes",
      "category": "Maps",
      "type": "Map-reading guide",
      "summary": "Markers show what can appear on a map, not a live reading of the current match.",
      "details": [
        "The companion app is a planning map. It shows source-backed possible escape sites regardless of which escapes the game activates in one match. It does not connect to the live match or predict current availability.",
        "Civilian escape-sedan markers refer to candidate vehicle starting positions. Separate vehicle escape trigger volumes in the level files are not automatically additional cars.",
        "Players can toggle each escape type and optional supply layers without changing the underlying source records.",
        "Patch 1.3.0 adds hatch candidates on four maps without expanding the escape spawn pool. Bicycles, ordinary station wagons and CB Radios are optional utility layers, not additional escape types.",
        "The companion shows 139 escape/departure records: 29 cellars, 8 gates, 29 hatches, 49 sedans and 24 departure records."
      ],
      "related": [
        "map-tower-farm",
        "sewer-escape",
        "items-possible-spawns",
        "bicycle-guide",
        "station-wagon-guide",
        "cb-radio-guide"
      ],
      "tags": [
        "maps",
        "candidate",
        "random",
        "escape",
        "car"
      ],
      "sourceIds": [
        "gamefiles",
        "map-design-cp08",
        "official-multiplayer",
        "official-130",
        "gamefiles-130"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified"
    },
    {
      "id": "map-paper-vs-realistic",
      "title": "Realistic and Paper Map Views",
      "category": "Maps",
      "type": "Navigation",
      "summary": "Two artwork styles, one set of possible escape locations.",
      "details": [
        "Realistic view is intended to help identify roads, buildings and terrain from their overhead appearance. It has no artificial grid or coordinate labels.",
        "Paper view retains the street names, building numbers and grid already printed into its map image. The companion app must not draw a second grid over either view.",
        "Switching views should keep the selected location, zoom and filter state. Marker offsets must follow each texture's registration rather than assume artwork is pixel-identical."
      ],
      "related": [
        "map-possible-locations"
      ],
      "tags": [
        "paper",
        "realistic",
        "grid",
        "style",
        "map"
      ],
      "sourceIds": [
        "map-design-cp08"
      ],
      "evidenceStatus": "design_specification_not_implemented"
    },
    {
      "id": "items-possible-spawns",
      "title": "How Possible Item Spawns Work",
      "category": "Items",
      "type": "Loot guide",
      "summary": "A marked item location means an item may appear there, never that it is guaranteed.",
      "details": [
        "Individual direct spawners have weighted candidate item lists. A physical marker may list more than one possible item.",
        "Other sources include searchable containers, interactions and dynamic loot. Contents and final odds are not fully verified.",
        "Enable the escape supply layer and filter by item or escape purpose, including Sewer Hatch. The 351 tagged sources are distinct from 521 searchable-object positions."
      ],
      "related": [
        "item-spawns",
        "items-indoors-outdoors",
        "map-possible-locations",
        "dynamic-loot-guide"
      ],
      "tags": [
        "loot",
        "spawn",
        "random",
        "weights",
        "items"
      ],
      "sourceIds": [
        "gamefiles",
        "official-110",
        "official-multiplayer",
        "gamefiles-130"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified"
    },
    {
      "id": "items-indoors-outdoors",
      "title": "Indoor and Outdoor Spawn Labels",
      "category": "Items",
      "type": "Data-quality guide",
      "summary": "Indoor or outdoor labels remain unverified for most candidate item spawners.",
      "details": [
        "A two-dimensional overhead map may make a point appear to lie over a building or on open ground. That does not prove which floor or searchable object contains it.",
        "Our room outlines and available collision exports are incomplete, and several checks disagree with the artwork. The app should keep those candidates labeled Unverified rather than falsely sorting them into an Indoor or Outdoor filter.",
        "Ordinary item-spawner actors and searchable-container components are different source systems. That distinction alone does not prove whether an item is loose or inside a drawer.",
        "Patch 1.3.0 coordinate corrections do not establish floor or indoor/outdoor classifications."
      ],
      "related": [
        "items-possible-spawns"
      ],
      "tags": [
        "indoor",
        "outdoor",
        "container",
        "unverified"
      ],
      "sourceIds": [
        "gamefiles",
        "gamefiles-130"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified"
    },
    {
      "id": "map-reference-discovery",
      "title": "Resident and Special Target Discovery",
      "category": "Maps",
      "type": "Patch-updated mechanics",
      "summary": "Resident and Special Target areas are no longer all visible at match start.",
      "details": [
        "Since Patch 1.2.0, Civilian map discoveries unfold as players approach Residents and interact with them. Convincing Residents expands discovery range and contributes toward revealing Special Targets.",
        "Michael reveals target areas gradually through Bloodthirst progression. The update defines distinct revelation milestones rather than showing all Resident and Special Target areas immediately.",
        "This guide describes the in-game map behavior. Companion app escape markers are separate, static reference locations and do not reveal the live positions of Residents.",
        "The November update increases Resident and Special Target spawn variation. The companion does not assign characters to individual AI start positions; current match discoveries remain the authoritative guide."
      ],
      "related": [
        "resident-interactions",
        "michael-bloodthirst",
        "map-possible-locations",
        "resident-types-guide"
      ],
      "tags": [
        "resident",
        "special target",
        "discovery",
        "patch 1.2.0"
      ],
      "sourceIds": [
        "official-120",
        "official-130",
        "gamefiles-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "sewer-escape",
      "title": "Sewer Hatch / Storm Drain Escape",
      "category": "Escapes",
      "type": "Tower Farm escape",
      "summary": "Sewer Hatches are possible on all five maps. Inspect the active hatch for its obstacles.",
      "details": [
        "Introduced at Tower Farm and extended to the four original maps in game patch 1.3.0. The companion records 29 candidate hatch positions.",
        "The default blueprint has overgrowth, a chain or padlock choice, and boards. Clear foliage and boards using the prompted interactions. Chains require Bolt Cutters; a padlock may accept an Escape Key or Bolt Cutters.",
        "Inspect the active exit: the exact runtime lock selection and order are not independently verified. The update did not increase the overall escape spawn pool."
      ],
      "related": [
        "map-tower-farm",
        "map-possible-locations",
        "bolt-cutters",
        "escape-key",
        "tower-farm-sewer"
      ],
      "tags": [
        "sewer",
        "storm drain",
        "tower farm",
        "escape",
        "hatch",
        "sewer hatch",
        "drain"
      ],
      "sourceIds": [
        "official-120",
        "gamefiles",
        "escape-guides-cp09",
        "official-130",
        "gamefiles-130"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified"
    },
    {
      "id": "police-wagon-guide",
      "title": "Police Wagon Escape",
      "category": "Police",
      "type": "Response-based escape",
      "summary": "The police wagon is a responding escape option, not a vehicle initially placed on the reference map.",
      "details": [
        "Police-response gameplay unfolds after contact with authorities and subsequent events in the match. The police wagon may become available during that progression, rather than existing as a fixed civilian escape sedan at match start.",
        "The Wiki may explain this method and its in-game interaction, but the map will not place Police Wagon spawn pins. We also avoid claiming fixed arrival times or an unsupported item requirement.",
        "The optional ordinary Station Wagon layer is separate from police-response vehicles and does not identify police vehicle or key spawns."
      ],
      "related": [
        "police-response",
        "police-car",
        "police-key-specificity",
        "station-wagon-guide"
      ],
      "tags": [
        "police",
        "wagon",
        "response",
        "escape"
      ],
      "sourceIds": [
        "legacy-app",
        "escape-guides-cp09",
        "official-multiplayer",
        "gamefiles-130"
      ],
      "evidenceStatus": "written_guide_only"
    },
    {
      "id": "police-key-specificity",
      "title": "Matching Police Keys to Police Cars",
      "category": "Police",
      "type": "Key guidance",
      "summary": "Police-car keys must correspond to the specific police vehicle; they are not universal.",
      "details": [
        "When a police car becomes available during a match, identify the matching vehicle-specific key. Finding a different police-car key does not make it valid for every police car.",
        "Civilian Sedan Keys are separate items used for repairable civilian escape sedans. Police cars and their keys do not appear as starting-map pins in the companion app.",
        "This matching rule is user-confirmed gameplay knowledge; a future direct gameplay or blueprint test can establish the exact vehicle and key pairing labels.",
        "The optional ordinary Station Wagon layer is separate from police-response vehicles and does not identify police vehicle or key spawns."
      ],
      "related": [
        "police-car",
        "police-car-keys",
        "broken-sedan",
        "station-wagon-guide"
      ],
      "tags": [
        "police",
        "key",
        "matching",
        "car"
      ],
      "sourceIds": [
        "user-rule",
        "escape-guides-cp09",
        "gamefiles-130"
      ],
      "evidenceStatus": "user_confirmed_gameplay"
    },
    {
      "id": "escape-noise",
      "title": "Noise from Escape Interactions",
      "category": "Escapes",
      "type": "Gameplay warning",
      "summary": "Working on an escape can expose your position through noise.",
      "details": [
        "The multiplayer overview warns that beginning escape sequences creates substantial noise. The October 27 patch also added noise pings from escape interactions.",
        "Treat escape preparation as a risk: check your surroundings and expect Michael to react to audible activity. The companion app shows possible sites, not whether an attempt is currently quiet or safe.",
        "The November patch increases noise ping intensity for cutter use and unsuccessful lock-opening attempts."
      ],
      "related": [
        "map-possible-locations",
        "sewer-escape"
      ],
      "tags": [
        "noise",
        "escape",
        "michael",
        "warning"
      ],
      "sourceIds": [
        "official-120",
        "official-multiplayer",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "multiplayer-roles",
      "title": "Multiplayer Roles and Objectives",
      "category": "Gameplay",
      "type": "Getting started",
      "summary": "A 1v4 match pits four Civilians against Michael Myers.",
      "details": [
        "Civilians search for supplies, contact and persuade Residents, and try to leave Haddonfield through whichever escape routes are available. They can assist one another while adapting to randomized objectives.",
        "Michael stalks, tracks and attacks residents and player Civilians. The killer also has Special Targets that offer added rewards when eliminated before a deadline.",
        "After dying, a Civilian may still support teammates through spectator systems and, under the game's rules, can return in a police-related role or as Dr. Loomis.",
        "The November update adjusts victory score bands and Resident escape credit. See the scoring and Resident interaction guides."
      ],
      "related": [
        "resident-interactions",
        "michael-killer-sense",
        "map-possible-locations",
        "victory-scoring",
        "resident-types-guide"
      ],
      "tags": [
        "civilian",
        "michael",
        "1v4",
        "basics"
      ],
      "sourceIds": [
        "official-multiplayer",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "resident-interactions",
      "title": "Talking to Residents",
      "category": "Gameplay",
      "type": "Civilian objective",
      "summary": "Resident conversations help with police contact, followers, and escape information.",
      "details": [
        "Civilians can find and convince Residents to take the threat seriously. Successful conversations can enable more police calls, hiding commands or escorts, depending on the available interactions.",
        "Patch 1.2.0 increased the chance that Residents and Special Targets provide escape item or location information after successful conversations.",
        "A resident telling you about an item is not equivalent to a fixed starting-map item spawn. Use the in-game discovery to supplement, not replace, companion map candidate markers.",
        "The command wheel cannot command a Resident already following someone else. Prior interaction can award credit when a Resident or Special Target escapes; opening an exit they later use can award an escape assist.",
        "Knocking on a locked door may prompt a nearby Resident to open it. Followers have improved AI in this patch."
      ],
      "related": [
        "map-reference-discovery",
        "multiplayer-roles",
        "resident-types-guide"
      ],
      "tags": [
        "residents",
        "conversation",
        "police",
        "escort"
      ],
      "sourceIds": [
        "official-multiplayer",
        "official-120",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "michael-killer-sense",
      "title": "Killer Sense and Stalking",
      "category": "Michael Myers",
      "type": "Core ability",
      "summary": "Killer Sense helps Michael locate and focus on victims.",
      "details": [
        "Michael starts with Killer Sense and Shape Jump as core traits. Killer Sense provides a first-person stalking perspective that strengthens awareness of nearby prey.",
        "Focusing on victims builds Stalk levels, which can improve tracking and enable further execution options. This is a general gameplay overview rather than a numerical ability reference.",
        "Stalking is faster at Bloodthirst tiers 0–2. Breaking free of a Grab is harder at Stalk levels 1–2. Michael also has greater escape discovery distance."
      ],
      "related": [
        "michael-shape-jump",
        "michael-bloodthirst"
      ],
      "tags": [
        "michael",
        "killer sense",
        "stalk"
      ],
      "sourceIds": [
        "official-multiplayer",
        "official-progression",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "michael-shape-jump",
      "title": "Shape Jump and Darkness",
      "category": "Michael Myers",
      "type": "Core ability",
      "summary": "Shape Jump supports stealthy traversal, with entry and exit restrictions.",
      "details": [
        "Shape Jump lets Michael move swiftly through the environment and access Shape Dash. It is tied to cover, darkness and the target's line of sight.",
        "The official multiplayer overview states that Michael can enter or leave Shape Jump only under darkness or when he is outside a Resident's line of sight. Power and lighting changes can therefore influence pursuit routes.",
        "Movement and visibility values have been tuned in patches; do not assume old numeric values remain current.",
        "Leaving Shape Jump via Reality Tear now uses a quicker exit animation rather than staggering Michael."
      ],
      "related": [
        "michael-killer-sense",
        "michael-blackout",
        "ability-reality-tear"
      ],
      "tags": [
        "shape jump",
        "shape dash",
        "darkness",
        "michael"
      ],
      "sourceIds": [
        "official-multiplayer",
        "official-110",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "michael-blackout",
      "title": "Blackout and Escape Interactions",
      "category": "Michael Myers",
      "type": "Ability",
      "summary": "Blackout can interfere with escape routes and nearby doors.",
      "details": [
        "Blackout is one of Michael's selectable abilities. Patch 1.2.0 specifies that Blackout closes open Escapes in its radius and also locks or closes nearby doors.",
        "Civilian players should not assume a previously opened exit will stay open through Michael's ability use. This page describes the patch behavior without guessing exact radius or duration.",
        "Patch 1.3.0 fixes Civilians becoming stuck inside Storm Cellars during Blackout and a cellar door closing issue when Blackout interrupts opening."
      ],
      "related": [
        "michael-shape-jump",
        "escape-noise"
      ],
      "tags": [
        "blackout",
        "michael",
        "doors",
        "escape"
      ],
      "sourceIds": [
        "official-progression",
        "official-120",
        "official-130"
      ],
      "evidenceStatus": "verified_for_draft"
    },
    {
      "id": "michael-bloodthirst",
      "title": "Bloodthirst and Target Revelation",
      "category": "Michael Myers",
      "type": "Progression mechanic",
      "summary": "Michael reveals more Resident and Special Target areas as Bloodthirst rises.",
      "details": [
        "The October 27 update ties Michael's map information to Bloodthirst. At tier zero no target areas are revealed; later tiers progressively uncover Resident and Special Target areas.",
        "At the highest listed tier, the remaining Resident and Special Target areas appear, with beams for Special Targets. This is the in-game map system and should not be confused with the companion map's static possible escape locations.",
        "The exact damage and resistance effects of Bloodthirst can change by patch. This page focuses only on the developer-confirmed discovery effect.",
        "Stalk speed increased at Bloodthirst tiers 0–2; Reality Tear cooldown scaling was fixed."
      ],
      "related": [
        "map-reference-discovery",
        "michael-killer-sense",
        "ability-reality-tear"
      ],
      "tags": [
        "bloodthirst",
        "michael",
        "residents",
        "target"
      ],
      "sourceIds": [
        "official-120",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "civilian-attributes",
      "title": "Civilian Attributes",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "Athleticism, Personality, Resourcefulness and Capability affect different tasks.",
      "details": [
        "Athleticism relates to movement on foot and bicycle. Personality affects how Civilians talk to and command Residents, how they alert police, and their resistance to Fear and Stalk.",
        "Resourcefulness contributes to repair skills, environmental awareness, and operating vehicles or firearms. Capability covers effectiveness with melee weapons and thrown objects.",
        "This overview is descriptive; character-specific numerical ranks should come from a verified in-game stats table before publication."
      ],
      "related": [
        "eugene-kelly",
        "michelle-blanton",
        "perk-decks"
      ],
      "tags": [
        "attributes",
        "athleticism",
        "personality",
        "resourcefulness",
        "capability"
      ],
      "sourceIds": [
        "official-progression"
      ],
      "evidenceStatus": "verified_for_draft"
    },
    {
      "id": "eugene-kelly",
      "title": "Eugene Kelly",
      "category": "Civilians",
      "type": "Character profile",
      "summary": "Eugene's Lurker trait rewards hiding in bushes.",
      "details": [
        "Eugene is a tabletop role-playing enthusiast and one of the two Civilian characters introduced in the October 27 update.",
        "His unique trait, Lurker, improves stamina regeneration and helps Stalk wear off faster while he remains hidden in stealth bushes.",
        "The developer lists Eugene as part of Civilian Pack 1. Availability may depend on owning that character pack.",
        "The Wizardry Progressive Challenge now requires 10 rather than 80, according to patch 1.3.0."
      ],
      "related": [
        "civilian-attributes",
        "michelle-blanton",
        "progressive-challenge-guide"
      ],
      "tags": [
        "eugene",
        "lurker",
        "civilian",
        "stamina"
      ],
      "sourceIds": [
        "official-120",
        "official-civilians",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "michelle-blanton",
      "title": "Michelle Blanton",
      "category": "Civilians",
      "type": "Character profile",
      "summary": "Michelle's Therapeutic trait helps nearby wounded allies when she heals.",
      "details": [
        "Michelle is Haddonfield's aspiring artist and joined the Civilian roster alongside Eugene in the October 27 update.",
        "Her Therapeutic trait distributes additional healing to nearby wounded Civilians and Residents when she uses a healing item. Patch 1.2.0 describes that nearby benefit as 25% of the item's healing amount.",
        "The developer lists Michelle as part of Civilian Pack 1, so players may need that pack to select her."
      ],
      "related": [
        "eugene-kelly",
        "civilian-attributes",
        "health-spray"
      ],
      "tags": [
        "michelle",
        "therapeutic",
        "healing",
        "civilian"
      ],
      "sourceIds": [
        "official-120",
        "official-civilians"
      ],
      "evidenceStatus": "verified_for_draft"
    },
    {
      "id": "scythe-weapon",
      "title": "Scythe Starting Weapon",
      "category": "Weapons",
      "type": "Michael weapon",
      "summary": "The Scythe became available with the October 27 Tower Farm update.",
      "details": [
        "The October 27 update introduced the Scythe as a starting weapon for Michael Myers. It is associated with Tower Farm's seasonal content update.",
        "The developer lists two unlock paths: completing the Scythe Progressive Challenges or purchasing the new 1989 Michael Myers version.",
        "The Wiki should link to the separate Challenge tracker for current Scythe progression objectives instead of duplicating an unverified sequence here.",
        "The Scythe can be found on Tower Farm. It becomes a Starting Weapon after completing the Scythe Progressive Challenges, or through the Halloween 5 (1989) Michael skin unlock described in the October 27 patch.",
        "Exact damage, attack speed and individual challenge targets are not verified here."
      ],
      "related": [
        "map-tower-farm",
        "progressive-challenge-guide"
      ],
      "tags": [
        "scythe",
        "weapon",
        "michael",
        "tower farm"
      ],
      "sourceIds": [
        "official-120"
      ],
      "evidenceStatus": "verified_for_draft"
    },
    {
      "id": "michael-skins-2026",
      "title": "October 2026 Michael Myers Skins",
      "category": "Michael Myers",
      "type": "Cosmetic information",
      "summary": "The Tower Farm update introduced Halloween 5 and Halloween (2018) Michael appearances.",
      "details": [
        "The October 27 update added purchasable Michael Myers appearances inspired by Halloween 5: The Revenge of Michael Myers and Halloween (2018).",
        "These are cosmetic/character presentation options distinct from the map's escape information. Avoid assuming a different costume changes core mechanics without direct evidence.",
        "The Scythe starting weapon has an unlock route connected to purchasing the new 1989 version of Michael, as described in the same patch."
      ],
      "related": [
        "scythe-weapon"
      ],
      "tags": [
        "skins",
        "michael",
        "1989",
        "2018"
      ],
      "sourceIds": [
        "official-120"
      ],
      "evidenceStatus": "verified_for_draft"
    },
    {
      "id": "perk-decks",
      "title": "Perk Cards and Decks",
      "category": "Progression",
      "type": "Civilian customization",
      "summary": "Civilians can use Perk Points to acquire cards and assemble loadout decks.",
      "details": [
        "Matches award Perk Points, which can be spent on randomized Perk Card rolls. Greater spending can improve the odds of a higher-rarity card, while cards may also receive temporary level upgrades.",
        "Players organize their acquired cards into decks equipped on Civilian loadouts. Details such as exact card percentages are patch-sensitive and should be reviewed against current developer changes.",
        "The October 6 update also limited each deck to two copies of the same perk card.",
        "Loadout and Perk Deck names can now be customized. Matchmaking lobbies allow loadout switching; Private Match lobbies do not yet support it.",
        "The new Legendary Fated Find card grants a random item relevant to an escape objective. Knockout, Deaden, Elusory, Fade to Black and Ghost received fixes."
      ],
      "related": [
        "civilian-attributes",
        "progression-tracks",
        "fated-find",
        "matchmaking-loadouts"
      ],
      "tags": [
        "perk",
        "deck",
        "perk points",
        "civilian"
      ],
      "sourceIds": [
        "official-progression",
        "official-110",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "progression-tracks",
      "title": "Progression Levels and Prestige",
      "category": "Progression",
      "type": "Progression overview",
      "summary": "Profile, Killer, Civilian and Weapon levels unlock rewards and prestige paths.",
      "details": [
        "The game tracks XP across four kinds of progress: overall Profile level, Michael's Killer level, individual Civilian character levels and Michael's weapon-specific levels.",
        "Progress can unlock cosmetics, starting items, abilities, challenge tiers and executions. Prestige is available after reaching maximum levels in the relevant progression tracks.",
        "For exact Prestige objectives and tier requirements, follow the Challenges section, which should keep sourced targets and unresolved values clearly separate.",
        "Prestige Challenges now last 48 hours and may be canceled or rerolled without a Perk Point refund."
      ],
      "related": [
        "perk-decks",
        "progressive-challenge-guide",
        "story-challenges-guide",
        "prestige-challenge-guide"
      ],
      "tags": [
        "profile",
        "killer",
        "civilian",
        "weapon",
        "prestige"
      ],
      "sourceIds": [
        "official-progression",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "story-challenges-guide",
      "title": "Story Mode Challenges",
      "category": "Challenges",
      "type": "Challenge category",
      "summary": "Optional objectives appear throughout the six-chapter Michael Myers story.",
      "details": [
        "The single-player campaign follows Michael across six chapters. Optional story objectives offer additional cosmetic rewards.",
        "The companion app's upcoming Challenges section should hold the searchable per-chapter objective list and manual completion tracker. The Wiki supplies explanations and links rather than a second progress record.",
        "Some candidate objective descriptions in the research dataset still disagree between sources; publishing should preserve the developer-first sourcing rule and flag uncertain entries."
      ],
      "related": [
        "progression-tracks",
        "progressive-challenge-guide"
      ],
      "tags": [
        "story",
        "challenge",
        "chapters",
        "singleplayer"
      ],
      "sourceIds": [
        "official-story",
        "official-progression"
      ],
      "evidenceStatus": "guide_verified_objectives_in_separate_research"
    },
    {
      "id": "progressive-challenge-guide",
      "title": "Progressive Challenges",
      "category": "Challenges",
      "type": "Challenge category",
      "summary": "Progressive objectives are sequential and linked to characters, Michael variants or weapons.",
      "details": [
        "Progressive Challenges advance in sequence and are associated with a particular character, Michael variant or weapon.",
        "The Eugene Wizardry target was reduced from 80 to 10 in patch 1.3.0. Splintering Strike (Wood Axe) was adjusted to be more consistent. Shadow Strike now correctly contributes to applicable bicycle dismount challenges.",
        "Bloodthirsty Execution challenges now receive credit if the intended execution is replaced because there is not enough space.",
        "The Scythe has a developer-confirmed Progressive Challenge unlock route; the full objective sequence is not independently verified."
      ],
      "related": [
        "scythe-weapon",
        "story-challenges-guide",
        "progression-tracks",
        "eugene-kelly",
        "weapon-wood-axe",
        "ability-shadow-strike"
      ],
      "tags": [
        "progressive",
        "challenges",
        "sequence",
        "scythe"
      ],
      "sourceIds": [
        "official-progression",
        "official-120",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "passive-challenge-guide",
      "title": "Passive Challenges",
      "category": "Challenges",
      "type": "Challenge category",
      "summary": "Passive objectives track activity without requiring a specific sequential chain.",
      "details": [
        "Passive Challenges cover recurring activities for Michael and Civilians and are automatically tracked in the game.",
        "The companion app's future Challenges section can organize these by role and milestones while allowing manual tracking of progress. This would not imply automatic synchronization with the game.",
        "Patch notes sometimes change tracking behavior or balance; the Challenges database must retain source date and confidence for each objective."
      ],
      "related": [
        "progressive-challenge-guide",
        "story-challenges-guide"
      ],
      "tags": [
        "passive",
        "challenges",
        "milestones"
      ],
      "sourceIds": [
        "official-progression",
        "official-110"
      ],
      "evidenceStatus": "verified_for_draft"
    },
    {
      "id": "prestige-challenge-guide",
      "title": "Prestige Challenge Research Status",
      "category": "Challenges",
      "type": "Challenge category",
      "summary": "Prestige Challenges have a 48-hour timer and can be canceled or rerolled without a Perk Point refund.",
      "details": [
        "The November patch extends the previous 24-hour limit to 48 hours.",
        "Specific tier objectives and rewards remain partly unverified; consult the in-game challenge screen for current targets."
      ],
      "related": [
        "progression-tracks",
        "progressive-challenge-guide"
      ],
      "tags": [
        "prestige",
        "tier",
        "challenge",
        "verification"
      ],
      "sourceIds": [
        "official-progression",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "civilian-roster-2026",
      "title": "Playable Civilian Roster: October 2026",
      "category": "Civilians",
      "type": "Roster guide",
      "summary": "Fourteen playable Civilians are represented after the October 27 additions.",
      "details": [
        "IllFonic originally announced ten Standard Edition Civilians. Community launch records also list Richard Hawthorne and Alexis Purcell; the October 27 content update then added Eugene Kelly and Michelle Blanton. Together these establish the current fourteen-character roster.",
        "The original 12 character stat lines and three-trait labels below are community-sourced, not a developer-certified post-patch data table. Eugene and Michelle have developer-confirmed traits but no trustworthy four-stat values in the reviewed public announcement.",
        "All characters share the four stat categories: Capability, Athleticism, Personality, and Resourcefulness. Stat points should not be interpreted as linear percentage bonuses; the September 22 patch changed high- and low-stat scaling.",
        "Avoid inventing active unlock states, equip conditions, or exact percentages for traits. Current game menus can settle those questions during later PC validation."
      ],
      "related": [
        "eugene-kelly",
        "michelle-blanton"
      ],
      "tags": [
        "civilians",
        "playable civilian roster: october 2026"
      ],
      "sourceIds": [
        "official-film-characters",
        "official-patch120",
        "official-progression",
        "official-patch103",
        "community-roster"
      ],
      "evidenceStatus": "developer_roster_count_with_community_stat_values"
    },
    {
      "id": "civilian-eric-dunn",
      "title": "Eric Dunn",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "A practical explorer who can spot route information while helping the group find its next objective.",
      "details": [
        "A practical explorer who can spot route information while helping the group find its next objective.",
        "Community-reported stats (out of 10): Capability 6, Athleticism 3, Personality 6, Resourcefulness 8.",
        "Reported signature traits: Hunter’s Sense, Fast Fingers, Brimstone Fuse.",
        "Consider him for supply searches and awareness rather than relying only on sprint speed.",
        "Availability: available initially, community-reported. Confirm the current character-select screen before publishing this as an unlock requirement.",
        "Beer starting-item unlock: Eric Dunn level 15 as of patch 1.3.0."
      ],
      "related": [
        "civilian-roster-2026",
        "beer"
      ],
      "tags": [
        "civilians",
        "eric dunn"
      ],
      "sourceIds": [
        "official-progression",
        "community-roster",
        "secondary-character",
        "official-130"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 6,
        "athleticism": 3,
        "personality": 6,
        "resourcefulness": 8,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "civilian-rachel-calahan",
      "title": "Rachel Calahan",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "A cautious, occult-minded Civilian whose listed traits focus on resisting or detecting Michael.",
      "details": [
        "A cautious, occult-minded Civilian whose listed traits focus on resisting or detecting Michael.",
        "Community-reported stats (out of 10): Capability 7, Athleticism 5, Personality 2, Resourcefulness 8.",
        "Reported signature traits: Full Moon, Aura of Awareness, Sixth Sense.",
        "Use her awareness to help avoid a surprise encounter; her relatively low listed Personality suggests assigning dispatch-heavy tasks to someone else.",
        "Availability: available initially, community-reported. Confirm the current character-select screen before publishing this as an unlock requirement."
      ],
      "related": [
        "civilian-roster-2026"
      ],
      "tags": [
        "civilians",
        "rachel calahan"
      ],
      "sourceIds": [
        "official-heroes",
        "community-roster",
        "secondary-character"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 7,
        "athleticism": 5,
        "personality": 2,
        "resourcefulness": 8,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "civilian-tanya-harrison",
      "title": "Tanya Harrison",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "A sociable support choice whose listed traits help with noisemakers, phones, and protecting followers.",
      "details": [
        "A sociable support choice whose listed traits help with noisemakers, phones, and protecting followers.",
        "Community-reported stats (out of 10): Capability 4, Athleticism 6, Personality 10, Resourcefulness 5.",
        "Reported signature traits: Hi-Fi, Survival Skills, Guardian Shadow.",
        "She is a natural candidate for Resident conversations, with a community-reported maximum Personality score.",
        "Availability: available initially, community-reported. Confirm the current character-select screen before publishing this as an unlock requirement.",
        "Resident and Special Target escape credit after prior interaction can help with Entourage progression."
      ],
      "related": [
        "civilian-roster-2026",
        "resident-interactions"
      ],
      "tags": [
        "civilians",
        "tanya harrison"
      ],
      "sourceIds": [
        "official-heroes",
        "community-roster",
        "secondary-character",
        "official-130"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 4,
        "athleticism": 6,
        "personality": 10,
        "resourcefulness": 5,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "civilian-marcus-navarro",
      "title": "Marcus Navarro",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "An independent repair-focused Civilian who is especially relevant to vehicles and objectives.",
      "details": [
        "An independent repair-focused Civilian who is especially relevant to vehicles and objectives.",
        "Community-reported stats (out of 10): Capability 7, Athleticism 5, Personality 4, Resourcefulness 10.",
        "Reported signature traits: Lone Wolf, Repair Expert, Trespasser.",
        "His reported Resourcefulness score is the roster’s highest among the pre-update twelve; do not treat this as proof every repair succeeds automatically.",
        "Availability: available initially, community-reported. Confirm the current character-select screen before publishing this as an unlock requirement."
      ],
      "related": [
        "civilian-roster-2026"
      ],
      "tags": [
        "civilians",
        "marcus navarro"
      ],
      "sourceIds": [
        "official-heroes",
        "community-roster",
        "secondary-character"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 7,
        "athleticism": 5,
        "personality": 4,
        "resourcefulness": 10,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "civilian-jennifer-aarons",
      "title": "Jennifer Aarons",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "An agile, quiet-minded character with traits oriented toward evasion, reducing Stalk, and fighting back when frightened.",
      "details": [
        "An agile, quiet-minded character with traits oriented toward evasion, reducing Stalk, and fighting back when frightened.",
        "Community-reported stats (out of 10): Capability 5, Athleticism 9, Personality 6, Resourcefulness 7.",
        "Reported signature traits: Dreamer, Ghost, Survival Rage.",
        "She is a good reference point for movement-focused team composition, but raw stat differences do not equal speed percentages.",
        "Availability: level 5, community-reported. Confirm the current character-select screen before publishing this as an unlock requirement."
      ],
      "related": [
        "civilian-roster-2026"
      ],
      "tags": [
        "civilians",
        "jennifer aarons"
      ],
      "sourceIds": [
        "official-heroes",
        "community-roster",
        "secondary-character"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 5,
        "athleticism": 9,
        "personality": 6,
        "resourcefulness": 7,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "civilian-thomas-armitage",
      "title": "Thomas Armitage",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "A football captain whose reported trait kit favors leadership, defensive doors, and group movement.",
      "details": [
        "A football captain whose reported trait kit favors leadership, defensive doors, and group movement.",
        "Community-reported stats (out of 10): Capability 7, Athleticism 8, Personality 10, Resourcefulness 2.",
        "Reported signature traits: Running Back, Inspiring, Barricade.",
        "His high reported Personality and Athleticism favor helping people move together; low Resourcefulness can make him less ideal for repair tasks.",
        "Availability: level 10, community-reported. Confirm the current character-select screen before publishing this as an unlock requirement."
      ],
      "related": [
        "civilian-roster-2026"
      ],
      "tags": [
        "civilians",
        "thomas armitage"
      ],
      "sourceIds": [
        "official-heroes",
        "community-roster",
        "secondary-character"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 7,
        "athleticism": 8,
        "personality": 10,
        "resourcefulness": 2,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "civilian-lynda-van-der-klok",
      "title": "Lynda van der Klok",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "A film-inspired Civilian whose reported traits favor evasive, supportive interactions and disrupting danger.",
      "details": [
        "A film-inspired Civilian whose reported traits favor evasive, supportive interactions and disrupting danger.",
        "Community-reported stats (out of 10): Capability 4, Athleticism 8, Personality 7, Resourcefulness 5.",
        "Reported signature traits: Totally Amazing, Blinding Light, Fade to Black.",
        "Choose her as a mobile teammate and inspect the live trait descriptions for precise triggers; no unsupported bonus percentages are assigned here.",
        "Availability: level 25, community-reported. Confirm the current character-select screen before publishing this as an unlock requirement."
      ],
      "related": [
        "civilian-roster-2026"
      ],
      "tags": [
        "civilians",
        "lynda van der klok"
      ],
      "sourceIds": [
        "official-film-characters",
        "community-roster"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 4,
        "athleticism": 8,
        "personality": 7,
        "resourcefulness": 5,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "civilian-bob-simms",
      "title": "Bob Simms",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "A hard-hitting, athletic character whose trait list includes the officially named Heavyweight passive.",
      "details": [
        "A hard-hitting, athletic character whose trait list includes the officially named Heavyweight passive.",
        "Community-reported stats (out of 10): Capability 9, Athleticism 8, Personality 4, Resourcefulness 3.",
        "Reported signature traits: Heavyweight, Lethal Pitch, Runner’s High.",
        "The September 22 balance patch reduced Heavyweight’s melee and Fear-resistance effects, so pre-patch numerical guides should not be copied into the Wiki.",
        "Availability: level 40, community-reported. Confirm the current character-select screen before publishing this as an unlock requirement."
      ],
      "related": [
        "civilian-roster-2026"
      ],
      "tags": [
        "civilians",
        "bob simms"
      ],
      "sourceIds": [
        "official-film-characters",
        "official-patch103",
        "community-roster"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 9,
        "athleticism": 8,
        "personality": 4,
        "resourcefulness": 3,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "civilian-annie-brackett",
      "title": "Annie Brackett",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "A film-inspired survivor with a reported kit focused on getting away, making decisions, and persuading people.",
      "details": [
        "A film-inspired survivor with a reported kit focused on getting away, making decisions, and persuading people.",
        "Community-reported stats (out of 10): Capability 5, Athleticism 4, Personality 6, Resourcefulness 8.",
        "Reported signature traits: Speed Kills, Exit Strategy, Convincing Plea.",
        "Her listed Resourcefulness makes her worth considering for object interactions, though exact trait effects require a current in-game check.",
        "Availability: level 55, community-reported. Confirm the current character-select screen before publishing this as an unlock requirement."
      ],
      "related": [
        "civilian-roster-2026"
      ],
      "tags": [
        "civilians",
        "annie brackett"
      ],
      "sourceIds": [
        "official-film-characters",
        "community-roster"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 5,
        "athleticism": 4,
        "personality": 6,
        "resourcefulness": 8,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "civilian-laurie-strode",
      "title": "Laurie Strode",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "A balanced film-inspired character whose reported traits support escape awareness and close calls with Michael.",
      "details": [
        "A balanced film-inspired character whose reported traits support escape awareness and close calls with Michael.",
        "Community-reported stats (out of 10): Capability 8, Athleticism 6, Personality 9, Resourcefulness 7.",
        "Reported signature traits: Spatial Awareness, Knockout, Revenge.",
        "Community sources disagree whether she starts unlocked or is tied to an edition; show availability as needing live confirmation rather than asserting either.",
        "Availability: availability disputed across launch guides. Confirm the current character-select screen before publishing this as an unlock requirement."
      ],
      "related": [
        "civilian-roster-2026"
      ],
      "tags": [
        "civilians",
        "laurie strode"
      ],
      "sourceIds": [
        "official-film-characters",
        "community-roster",
        "secondary-character"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 8,
        "athleticism": 6,
        "personality": 9,
        "resourcefulness": 7,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "civilian-richard-hawthorne",
      "title": "Richard Hawthorne",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "A Digital Deluxe Civilian whose reported traits reward a risky party-oriented playstyle and awareness.",
      "details": [
        "A Digital Deluxe Civilian whose reported traits reward a risky party-oriented playstyle and awareness.",
        "Community-reported stats (out of 10): Capability 6, Athleticism 7, Personality 9, Resourcefulness 5.",
        "Reported signature traits: Affluent Partier, Witness State, Illusory.",
        "Older guides call Witness State “Hyper Focused” and Illusory “Chaotic.” Keep aliases in research, but the current names and numerical effects need verification against the installed build.",
        "Availability: Digital Deluxe, developer edition detail not independently checked. Confirm the current character-select screen before publishing this as an unlock requirement."
      ],
      "related": [
        "civilian-roster-2026"
      ],
      "tags": [
        "civilians",
        "richard hawthorne"
      ],
      "sourceIds": [
        "community-richard",
        "community-roster",
        "secondary-character"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 6,
        "athleticism": 7,
        "personality": 9,
        "resourcefulness": 5,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "civilian-alexis-purcell",
      "title": "Alexis Purcell",
      "category": "Civilians",
      "type": "Character guide",
      "summary": "A reported high-Personality specialist whose traits emphasize followers and successful communication.",
      "details": [
        "A reported high-Personality specialist whose traits emphasize followers and successful communication.",
        "Community-reported stats (out of 10): Capability 2, Athleticism 8, Personality 10, Resourcefulness 5.",
        "Reported signature traits: Popular, Panic Contagion, Smooth Talker.",
        "Older sources call the middle trait “Savior Stimulant.” Preserve the naming disagreement in the evidence notes; don’t assign a possibly outdated speed or skill-check percentage.",
        "Availability: Digital Deluxe, community-reported. Confirm the current character-select screen before publishing this as an unlock requirement."
      ],
      "related": [
        "civilian-roster-2026"
      ],
      "tags": [
        "civilians",
        "alexis purcell"
      ],
      "sourceIds": [
        "community-alexis",
        "community-roster",
        "secondary-character"
      ],
      "evidenceStatus": "community_trait_and_stats_unconfirmed_postpatch",
      "reportedStats": {
        "capability": 2,
        "athleticism": 8,
        "personality": 10,
        "resourcefulness": 5,
        "verification": "community only, not current game certified"
      }
    },
    {
      "id": "michael-weapons-overview",
      "title": "Michael Myers: Starting Weapons",
      "category": "Weapons",
      "type": "Weapon guide",
      "summary": "Choose a starting weapon before entering a match; the Scythe joined the known list on October 27.",
      "details": [
        "The pre-update reference set includes Kitchen Knife, Hatchet, Wood Axe, Pick-Axe, and Pitchfork. IllFonic added the Scythe in Patch 1.2.0, so these six have source support across launch and update materials.",
        "The Scythe can be obtained on Tower Farm during a match and unlocked as a starting weapon through its Progressive Challenges. Purchasing the Halloween 5 (1989) Michael skin also grants the starting-weapon unlock immediately.",
        "Do not publish exact damage numbers, attack reach, stamina costs or detailed unlock levels yet: third-party guides disagree and earlier balance patches changed weapon power and attack timing.",
        "A starting-weapon selection is distinct from loose world items. Weapon Level and challenges can unlock separate cosmetics and progression rewards."
      ],
      "related": [
        "scythe-weapon"
      ],
      "tags": [
        "weapons",
        "michael myers: starting weapons"
      ],
      "sourceIds": [
        "official-progression",
        "official-patch120",
        "official-patch103",
        "secondary-weapons"
      ],
      "evidenceStatus": "developer_for_scythe_community_for_legacy_list"
    },
    {
      "id": "weapon-kitchen-knife",
      "title": "Kitchen Knife",
      "category": "Weapons",
      "type": "Michael starting weapon",
      "summary": "Iconic close-range starting weapon; treat as the standard knife reference.",
      "details": [
        "Iconic close-range starting weapon; treat as the standard knife reference.",
        "Its ability to perform attacks and executions is supported by gameplay references. Keep precise animation timing and damage values out of the reference until validated.",
        "This page covers Michael’s selectable starting weapon, not a promise that the item spawns at particular map coordinates.",
        "Weapon-specific performance and unlock details must be checked against the current game rather than copied from launch-era guides."
      ],
      "related": [
        "michael-weapons-overview"
      ],
      "tags": [
        "weapons",
        "kitchen knife"
      ],
      "sourceIds": [
        "secondary-weapons",
        "official-progression"
      ],
      "evidenceStatus": "developer_classification_and_or_community_details"
    },
    {
      "id": "weapon-hatchet",
      "title": "Hatchet",
      "category": "Weapons",
      "type": "Michael starting weapon",
      "summary": "A compact bladed weapon with thrown-weapon interactions described in community guides.",
      "details": [
        "A compact bladed weapon with thrown-weapon interactions described in community guides.",
        "Community unlock reports conflict: one article lists it available initially, another says level 20. Do not choose a definite unlock requirement yet.",
        "This page covers Michael’s selectable starting weapon, not a promise that the item spawns at particular map coordinates.",
        "Weapon-specific performance and unlock details must be checked against the current game rather than copied from launch-era guides."
      ],
      "related": [
        "michael-weapons-overview"
      ],
      "tags": [
        "weapons",
        "hatchet"
      ],
      "sourceIds": [
        "secondary-weapons",
        "official-progression",
        "community-hatchet"
      ],
      "evidenceStatus": "developer_classification_and_or_community_details"
    },
    {
      "id": "weapon-wood-axe",
      "title": "Wood Axe",
      "category": "Weapons",
      "type": "Michael starting weapon",
      "summary": "A heavy axe whose combo speed and attack damage were reduced by the September 22 patch.",
      "details": [
        "A heavy axe whose combo speed and attack damage were reduced by the September 22 patch.",
        "Old damage charts and fast-combo recommendations are outdated; do not list pre-patch damage numbers as current.",
        "This page covers Michael’s selectable starting weapon, not a promise that the item spawns at particular map coordinates.",
        "Weapon-specific performance and unlock details must be checked against the current game rather than copied from launch-era guides.",
        "Splintering Strike Progressive Challenge was adjusted in patch 1.3.0."
      ],
      "related": [
        "michael-weapons-overview"
      ],
      "tags": [
        "weapons",
        "wood axe"
      ],
      "sourceIds": [
        "secondary-weapons",
        "official-progression",
        "official-patch103",
        "official-130"
      ],
      "evidenceStatus": "developer_classification_and_or_community_details"
    },
    {
      "id": "weapon-pick-axe",
      "title": "Pick-Axe",
      "category": "Weapons",
      "type": "Michael starting weapon",
      "summary": "A heavy pick-style melee weapon whose combo speed and attack damage were reduced in Patch 1.0.3.",
      "details": [
        "A heavy pick-style melee weapon whose combo speed and attack damage were reduced in Patch 1.0.3.",
        "The ability to break certain obstacles is reported in secondary databases but not certified by the developer in the sources reviewed here.",
        "This page covers Michael’s selectable starting weapon, not a promise that the item spawns at particular map coordinates.",
        "Weapon-specific performance and unlock details must be checked against the current game rather than copied from launch-era guides."
      ],
      "related": [
        "michael-weapons-overview"
      ],
      "tags": [
        "weapons",
        "pick-axe"
      ],
      "sourceIds": [
        "secondary-weapons",
        "official-progression",
        "official-patch103"
      ],
      "evidenceStatus": "developer_classification_and_or_community_details"
    },
    {
      "id": "weapon-pitchfork",
      "title": "Pitchfork",
      "category": "Weapons",
      "type": "Michael starting weapon",
      "summary": "Long bladed farming weapon listed among Michael’s pre-update starting choices by multiple community guides.",
      "details": [
        "Long bladed farming weapon listed among Michael’s pre-update starting choices by multiple community guides.",
        "Some guides report a throwable interaction. Leave throw conditions and weapon-level unlocks as pending in-game verification.",
        "This page covers Michael’s selectable starting weapon, not a promise that the item spawns at particular map coordinates.",
        "Weapon-specific performance and unlock details must be checked against the current game rather than copied from launch-era guides."
      ],
      "related": [
        "michael-weapons-overview"
      ],
      "tags": [
        "weapons",
        "pitchfork"
      ],
      "sourceIds": [
        "secondary-weapons",
        "official-progression"
      ],
      "evidenceStatus": "developer_classification_and_or_community_details"
    },
    {
      "id": "michael-abilities-overview",
      "title": "Michael Myers: Traits and Ability Loadouts",
      "category": "Michael Myers",
      "type": "Loadout guide",
      "summary": "Killer Sense and Shape Jump are built in; three selectable abilities can further define the playstyle.",
      "details": [
        "IllFonic confirms that Killer Sense and Shape Jump are Michael’s two fixed traits and that his loadout also offers three ability choices. Developer examples include Reality Tear, Blackout, and Detection Pulse.",
        "Community sources name six selectable abilities: Detection Pulse, Reality Tear, Blackout, Evil Presence, Shape Mines, and Shadow Strike. Exact unlock levels and cooldown values are not consistently documented.",
        "The abilities can support different approaches such as locating people, changing movement, controlling power, or creating pressure. Avoid presenting any subjective ranking as developer fact.",
        "The September balance changes improved some post-downed protections; the October update changed how Resident and Special Target areas are revealed with Bloodthirst.",
        "Reality Tear exit behavior and cooldown scaling were adjusted, and escape discovery distance increased in the November patch."
      ],
      "related": [
        "michael-killer-sense",
        "michael-shape-jump",
        "michael-blackout",
        "michael-bloodthirst"
      ],
      "tags": [
        "michael myers",
        "michael myers: traits and ability loadouts"
      ],
      "sourceIds": [
        "official-progression",
        "official-multiplayer",
        "official-patch103",
        "official-patch120",
        "secondary-weapons",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_community_details_unverified"
    },
    {
      "id": "ability-detection-pulse",
      "title": "Detection Pulse",
      "category": "Michael Myers",
      "type": "Selectable ability",
      "summary": "Reveals or marks nearby targets and occupied locations according to community gameplay references.",
      "details": [
        "Reveals or marks nearby targets and occupied locations according to community gameplay references.",
        "The developer’s launch fixes specifically increased its effectiveness at locating Residents inside hiding spots.",
        "This is a selectable Michael ability; Killer Sense and Shape Jump remain separate built-in traits."
      ],
      "related": [
        "michael-abilities-overview"
      ],
      "tags": [
        "michael myers",
        "detection pulse"
      ],
      "sourceIds": [
        "official-progression",
        "secondary-weapons",
        "official-multiplayer"
      ],
      "evidenceStatus": "mixed_developer_and_community"
    },
    {
      "id": "ability-reality-tear",
      "title": "Reality Tear",
      "category": "Michael Myers",
      "type": "Selectable ability",
      "summary": "Lets Michael enter or leave Shape Jump under normally restricted conditions according to community descriptions.",
      "details": [
        "Lets Michael enter or leave Shape Jump under normally restricted conditions according to community descriptions.",
        "Normal Shape Jump requires darkness or lack of a Resident’s line of sight; this special ability is described as overriding those limits. Do not promise unlimited uses or a fixed cooldown.",
        "This is a selectable Michael ability; Killer Sense and Shape Jump remain separate built-in traits.",
        "Patch 1.3.0 removes the stagger on a Reality Tear exit from Shape Jump, replacing it with a quicker animation. Cooldown scaling across Bloodthirst tiers was corrected."
      ],
      "related": [
        "michael-abilities-overview"
      ],
      "tags": [
        "michael myers",
        "reality tear"
      ],
      "sourceIds": [
        "official-progression",
        "official-multiplayer",
        "secondary-weapons",
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_community_details_unverified"
    },
    {
      "id": "ability-blackout",
      "title": "Blackout",
      "category": "Michael Myers",
      "type": "Selectable ability",
      "summary": "Temporarily disrupts nearby lighting or powered systems to give Michael more opportunities to move in darkness.",
      "details": [
        "Temporarily disrupts nearby lighting or powered systems to give Michael more opportunities to move in darkness.",
        "The core darkness/Shape Jump interaction is developer-confirmed; exact Blackout radius, duration and affected vehicle conditions require in-game validation.",
        "This is a selectable Michael ability; Killer Sense and Shape Jump remain separate built-in traits.",
        "Patch 1.3.0 fixes Civilians becoming stuck inside Storm Cellars during Blackout and a cellar door closing issue when Blackout interrupts opening."
      ],
      "related": [
        "michael-abilities-overview"
      ],
      "tags": [
        "michael myers",
        "blackout"
      ],
      "sourceIds": [
        "official-progression",
        "official-multiplayer",
        "community-abilities",
        "official-130"
      ],
      "evidenceStatus": "mixed_developer_and_community"
    },
    {
      "id": "ability-evil-presence",
      "title": "Evil Presence",
      "category": "Michael Myers",
      "type": "Selectable ability",
      "summary": "A close-range aura ability reported to pressure grouped Civilians and strengthen Michael temporarily.",
      "details": [
        "A close-range aura ability reported to pressure grouped Civilians and strengthen Michael temporarily.",
        "Multiple community sources describe an aura and stagger response, but specific numerical boosts and unlock levels are not developer-certified here.",
        "This is a selectable Michael ability; Killer Sense and Shape Jump remain separate built-in traits."
      ],
      "related": [
        "michael-abilities-overview"
      ],
      "tags": [
        "michael myers",
        "evil presence"
      ],
      "sourceIds": [
        "community-abilities",
        "secondary-weapons"
      ],
      "evidenceStatus": "mixed_developer_and_community"
    },
    {
      "id": "ability-shape-mines",
      "title": "Shape Mines",
      "category": "Michael Myers",
      "type": "Selectable ability",
      "summary": "A placed trap ability that can interfere with targets when triggered.",
      "details": [
        "A placed trap ability that can interfere with targets when triggered.",
        "Patch 1.0.3 explicitly mentions the Shape Mine placement animation. Exact trap cap, map persistence, and trigger values remain unverified.",
        "This is a selectable Michael ability; Killer Sense and Shape Jump remain separate built-in traits."
      ],
      "related": [
        "michael-abilities-overview"
      ],
      "tags": [
        "michael myers",
        "shape mines"
      ],
      "sourceIds": [
        "official-patch103",
        "community-abilities"
      ],
      "evidenceStatus": "mixed_developer_and_community"
    },
    {
      "id": "ability-shadow-strike",
      "title": "Shadow Strike",
      "category": "Michael Myers",
      "type": "Selectable ability",
      "summary": "A special attack ability reported by community sources to briefly hinder a target.",
      "details": [
        "A special attack ability reported by community sources to briefly hinder a target.",
        "Public guides disagree on some animation details; preserve a broad description and require a current in-game inspection before specifying projectile behavior or cooldown.",
        "This is a selectable Michael ability; Killer Sense and Shape Jump remain separate built-in traits.",
        "The November patch fixes credit toward challenges for dismounting a Civilian from a bicycle using Shadow Strike."
      ],
      "related": [
        "michael-abilities-overview"
      ],
      "tags": [
        "michael myers",
        "shadow strike"
      ],
      "sourceIds": [
        "secondary-weapons",
        "community-abilities",
        "official-130"
      ],
      "evidenceStatus": "mixed_developer_and_community"
    },
    {
      "id": "bicycle-guide",
      "title": "Bicycles and Bike Locks",
      "category": "Gameplay",
      "type": "Utility locations",
      "summary": "Bicycles have 58 distinct possible map positions; locked bikes use a Lock Box Code.",
      "details": [
        "Enable Bicycles in Other useful locations. The marker identifies a candidate position, not a guaranteed bike.",
        "A locked bike requires a Lock Box Code in the current patch. Bike riding jitter at certain frame rates was also addressed.",
        "Bicycles are not a separate escape route or a guaranteed source of a code."
      ],
      "tags": [
        "bike",
        "bicycle",
        "lockbox",
        "lock box code"
      ],
      "related": [
        "map-possible-locations",
        "civilian-attributes",
        "ability-shadow-strike"
      ],
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified"
    },
    {
      "id": "station-wagon-guide",
      "title": "Station Wagons",
      "category": "Gameplay",
      "type": "Utility locations",
      "summary": "28 possible ordinary station wagon positions are shown in an optional map layer.",
      "details": [
        "Enable Station Wagons under Other useful locations. These are randomized vehicle candidates.",
        "Do not confuse ordinary wagons with civilian repairable sedans or the police-response wagon. No additional escape function, lock requirement or loot pool is verified for these markers."
      ],
      "tags": [
        "wagon",
        "vehicle",
        "station wagon"
      ],
      "related": [
        "map-possible-locations",
        "broken-sedan",
        "police-wagon-guide"
      ],
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified"
    },
    {
      "id": "cb-radio-guide",
      "title": "CB Radios",
      "category": "Gameplay",
      "type": "Utility locations",
      "summary": "The map includes 60 possible CB Radio communication positions across five maps.",
      "details": [
        "Enable CB Radios under Other useful locations. Game patch 1.3.0 adds more location variation.",
        "These are possible positions, not a live radio detector. The companion does not establish how many radios activate, exact interaction conditions or spawn odds."
      ],
      "tags": [
        "radio",
        "CB",
        "communication"
      ],
      "related": [
        "map-possible-locations",
        "resident-interactions",
        "police-response"
      ],
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified"
    },
    {
      "id": "resident-types-guide",
      "title": "Residents and Special Targets",
      "category": "Gameplay",
      "type": "Character discovery",
      "summary": "Elderly and Vagrant Residents join the existing categories in patch 1.3.0.",
      "details": [
        "Game character setup lists nine Townsfolk categories: Athletic, Biker, Casual, Elderly, Formal, Undergarment, Vagrant, Workhand and Youth.",
        "The two newly announced Resident types have distinct behavior; exact traits and per-position character assignments remain unverified.",
        "The game varies Resident and Special Target spawns. Use current in-game discoveries, conversations and role-specific revelation mechanics."
      ],
      "tags": [
        "resident",
        "townsfolk",
        "special target",
        "elderly",
        "vagrant"
      ],
      "related": [
        "map-reference-discovery",
        "resident-interactions",
        "michael-bloodthirst"
      ],
      "sourceIds": [
        "official-130",
        "gamefiles-130"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified"
    },
    {
      "id": "dynamic-loot-guide",
      "title": "Dynamic Loot and Escape Supplies",
      "category": "Items",
      "type": "Spawn information",
      "summary": "Configured loot ranges are separate from tagged map sources and searchable containers.",
      "details": [
        "The current dynamic loot table has 49 rows. Example configured counts: Bolt Cutters 1, Sedan Key 2–3, Gas Can 2–3, Repair Kit 9–12.",
        "Health Spray is configured for 8–12 and Pocket Knife for 2–3. These ranges are for this configuration only, not guaranteed quantities or probabilities across a match.",
        "The 351 tagged escape supply sources and 521 searchable objects are separate systems; searchable contents and runtime selection rules remain uncertain."
      ],
      "tags": [
        "loot",
        "spawn",
        "bolt cutters",
        "gas can",
        "repair kit"
      ],
      "related": [
        "item-spawns",
        "items-possible-spawns",
        "bolt-cutters",
        "sedan-key",
        "gasoline",
        "repair-kit"
      ],
      "sourceIds": [
        "gamefiles-130"
      ],
      "evidenceStatus": "gamefiles_130_runtime_unverified"
    },
    {
      "id": "fated-find",
      "title": "Fated Find",
      "category": "Progression",
      "type": "Legendary perk",
      "summary": "Grants a randomly selected item relevant to an escape objective.",
      "details": [
        "Added in game patch 1.3.0. The precise item-selection pool, timing and frequency are not established here."
      ],
      "tags": [
        "perk",
        "legendary",
        "escape objective"
      ],
      "related": [
        "perk-decks",
        "dynamic-loot-guide"
      ],
      "sourceIds": [
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "victory-scoring",
      "title": "Victory Score Thresholds",
      "category": "Gameplay",
      "type": "Scoring",
      "summary": "The November update rebalances the six victory categories.",
      "details": [
        "Overwhelming Civilian Victory: below −1,500. Civilian Victory: −1,500 to 1,500. Minor Civilian Victory: 1,500 to 3,000.",
        "Minor Michael Victory: 3,000 to 4,500. Michael Victory: 4,500 to 10,000. Michael Perfect Victory: above 10,000.",
        "The developer lists adjacent bands with shared endpoints; exact tie-breaking at those endpoints is not independently established."
      ],
      "tags": [
        "victory",
        "score",
        "points",
        "win condition"
      ],
      "related": [
        "multiplayer-roles",
        "progression-tracks"
      ],
      "sourceIds": [
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "matchmaking-loadouts",
      "title": "Matchmaking and Loadouts",
      "category": "Progression",
      "type": "Lobby features",
      "summary": "Matchmaking players can switch loadouts and rename their decks.",
      "details": [
        "Loadout changes in the lobby are limited to matchmaking, not Private Matches.",
        "The matchmaking countdown starts at 60 seconds, or 10 seconds when everyone is ready.",
        "Loadouts and Perk Decks can be renamed."
      ],
      "tags": [
        "lobby",
        "loadout",
        "perk deck",
        "matchmaking"
      ],
      "related": [
        "perk-decks",
        "progression-tracks"
      ],
      "sourceIds": [
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    },
    {
      "id": "game-patch-130",
      "title": "Game Patch 1.3.0",
      "category": "Gameplay",
      "type": "Update reference",
      "summary": "November 30, 2026: escape locations, gameplay balance and quality-of-life changes.",
      "details": [
        "This reference covers the new Sewer Hatch candidates, expanded sedan and utility spawn variation, reduced cutter availability, new Residents and revised victory bands.",
        "Other game changes include a replacement voice-chat system, additional HUD controls, engine upgrade, prestige and loadout changes, and gameplay fixes. This companion does not control these game settings.",
        "See the official game patch notes for the complete developer list."
      ],
      "tags": [
        "patch",
        "1.3.0",
        "november",
        "update",
        "voice chat",
        "HUD"
      ],
      "related": [
        "sewer-escape",
        "victory-scoring",
        "resident-types-guide",
        "matchmaking-loadouts",
        "fated-find",
        "dynamic-loot-guide"
      ],
      "sourceIds": [
        "official-130"
      ],
      "evidenceStatus": "patch_1_3_0_source_supported"
    }
  ]
};
