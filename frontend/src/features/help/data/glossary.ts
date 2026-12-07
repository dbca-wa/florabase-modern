/** A botanical term, with its definition as inline HTML (links to profiles and other terms). */
export interface GlossaryTerm {
	id: string;
	term: string;
	html: string;
}

export interface GlossaryGroup {
	letter: string;
	terms: GlossaryTerm[];
}

/** The botanical glossary, grouped by first letter. */
export const glossary: GlossaryGroup[] = [
	{
		letter: "A",
		terms: [
			{
				id: "abaxial",
				term: "abaxial",
				html: 'away from the axis, referring to the surface of an organ that is furthest from the axis in bud. <i>cf.</i> <a href="#adaxial">adaxial</a>',
			},
			{
				id: "abscission",
				term: "abscission",
				html: "the normal shedding from a plant of an organ that is mature or aged. <i>adj.</i> abscissile",
			},
			{
				id: "acaulescent",
				term: "acaulescent",
				html: "without a stem, or with stem so short that the leaves appear basal",
			},
			{
				id: "achene",
				term: "achene",
				html: 'a dry, 1-seeded, indehiscent fruit formed from a superior ovary of one carpel. Used to describe the fruit of the <a href="/browse/profile/22924">Asteraceae</a> formed from an inferior ovary, following the definition given by De Candolle; equivalent to the term cypsela',
			},
			{
				id: "actinomorphic",
				term: "actinomorphic",
				html: 'having radially arranged floral segments which are more or less equal in size and shape, referring to a flower, calyx or corolla. <i>cf.</i> <a href="#zygomorphic">zygomorphic</a>',
			},
			{ id: "aculeate", term: "aculeate", html: "covered in prickles" },
			{
				id: "acuminate",
				term: "acuminate",
				html: 'tapering gradually to a protracted point. <i>cf.</i> <a href="#attenuate">attenuate</a>',
			},
			{
				id: "acute",
				term: "acute",
				html: 'terminating in a distinct but not protracted point, the converging edges forming an angle of less than 90 degrees. <i>cf.</i> <a href="#obtuse">obtuse</a>',
			},
			{
				id: "adaxial",
				term: "adaxial",
				html: 'towards the axis, referring to the surface of an organ that is closest to the axis in bud. <i>cf.</i> <a href="#abaxial">abaxial</a>',
			},
			{
				id: "adherent",
				term: "adherent",
				html: 'touching without organic fusion, referring to parts normally separate, e.g. floral parts of different whorls. <i>cf.</i> <a href="#adnate">adnate</a>, <a href="#coherent">coherent</a>, <a href="#connate">connate</a>',
			},
			{
				id: "adnate",
				term: "adnate",
				html: 'fused to an organ of a different kind, e.g. a stamen fused to a petal or an anther fused for its whole length to the filament. Also used to describe the type of anther in some eucalypts which is basifixed, immobile and about as wide as long. <i>cf.</i> <a href="#adherent">adherent</a>, <a href="#coherent">coherent</a>, <a href="#connate">connate</a>',
			},
			{
				id: "adpressed",
				term: "adpressed",
				html: 'lying close to another organ but not fused to it. See <a href="#appressed">appressed</a>',
			},
			{
				id: "adventitious",
				term: "adventitious",
				html: "arising in abnormal positions, e.g. roots arising from the shoot system, buds arising elsewhere than in the axils of leaves",
			},
			{ id: "alien", term: "alien", html: "belonging to another place" },
			{
				id: "allomorphic",
				term: "allomorphic",
				html: "with a shape different from the typical shape",
			},
			{
				id: "alluvium",
				term: "alluvium",
				html: "deposits of earth, sand, etc., left by water flowing over land that is not permanently submerged",
			},
			{
				id: "alternate",
				term: "alternate",
				html: 'borne singly and spaced around and along the axis, applied to leaves or other organs on an axis. Also used to describe the position of floral parts of different whorls on different radii, e.g. stamens with respect to petals. <i>cf.</i> <a href="#opposite">opposite</a>',
			},
			{
				id: "amphibious",
				term: "amphibious",
				html: "capable of living on or in water or on drying soil. Frequently an amphibious plant has a different form in different habitats",
			},
			{ id: "amplexicaul", term: "amplexicaul", html: "clasping the stem" },
			{
				id: "anastomosing",
				term: "anastomosing",
				html: "connecting with one another, particularly applied to veins",
			},
			{ id: "ancipitous", term: "ancipitous", html: "two-edged" },
			{
				id: "androdioecious",
				term: "androdioecious",
				html: 'having male flowers and bisexual flowers on separate plants. <i>cf.</i> <a href="#gynodioecious">gynodioecious</a>',
			},
			{
				id: "androecium",
				term: "androecium",
				html: "the male part of a flower; a collective term for the stamens of one flower",
			},
			{
				id: "androgynous",
				term: "androgynous",
				html: "having male and female flowers in distinct parts of the same inflorescence",
			},
			{
				id: "andromonoecious",
				term: "andromonoecious",
				html: 'having male flowers and bisexual flowers on the same plant. <i>cf.</i> <a href="#gynomonoecious">gynomonoecious</a>',
			},
			{
				id: "angiosperm",
				term: "angiosperm",
				html: 'a division of seed plants with the ovules borne in an ovary. <i>cf.</i> <a href="#gymnosperm">gymnosperm</a>',
			},
			{
				id: "annual",
				term: "annual",
				html: 'completing the full cycle of germination to fruiting within a single year and then dying. <i>cf.</i> <a href="#biennial">biennial</a>, <a href="#perennial">perennial</a>',
			},
			{ id: "annular", term: "annular", html: "arranged in or forming a ring" },
			{
				id: "anther",
				term: "anther",
				html: "that part of the stamen in which the pollen is produced",
			},
			{
				id: "anthesis",
				term: "anthesis",
				html: "the period that a flower is open, i.e. between the opening of the bud and the onset of withering",
			},
			{
				id: "anthocarp",
				term: "anthocarp",
				html: "a false fruit consisting of the true fruit and the base of the floral whorls",
			},
			{
				id: "antrorse",
				term: "antrorse",
				html: 'directed upwards. <i>cf.</i> <a href="#retrorse">retrorse</a>',
			},
			{
				id: "apiculum",
				term: "apiculum",
				html: "a short, sharp, flexible point. <i>adj.</i> apiculate",
			},
			{
				id: "appressed",
				term: "appressed",
				html: "pressed closely to another organ but not united",
			},
			{
				id: "aquatic",
				term: "aquatic",
				html: 'a plant living in or on water for all or a substantial part of its life span. <i>cf.</i> <a href="#terrestrial">terrestrial</a>',
			},
			{
				id: "arborescent",
				term: "arborescent",
				html: "resembling a tree; applied to non-woody plants attaining tree height and to shrubs tending to become tree-like in size",
			},
			{
				id: "aril",
				term: "aril",
				html: "a fleshy to hard structure which develops from the funicle or ovule after fertilisation and encloses all or part of the seed. <i>adj.</i> arillate",
			},
			{
				id: "aristate",
				term: "aristate",
				html: "having a stiff, bristle-like tip",
			},
			{
				id: "aristulate",
				term: "aristulate",
				html: "having a small, stiff, bristle-like tip; a diminutive of aristate",
			},
			{
				id: "articulate",
				term: "articulate",
				html: "jointed; usually fracturing easily at the nodes or point of articulation into segments or articles",
			},
			{
				id: "ascending",
				term: "ascending",
				html: 'arched upwards in the lower part and becoming erect in the upper part. <i>cf.</i> <a href="#decumbent">decumbent</a>, <a href="#procumbent">procumbent</a>',
			},
			{
				id: "attenuate",
				term: "attenuate",
				html: 'tapering gradually. <i>cf.</i> <a href="#acuminate">acuminate</a>',
			},
			{
				id: "auricle",
				term: "auricle",
				html: "an ear shaped appendage at the base of a leaf, leaflet or corolla lobe; or an ear-like outgrowth at the base of the sheath of some grasses and other monocots. <i>adj.</i> auriculate, also used to describe a leaf base which has lobes on both sides of the petiole",
			},
			{
				id: "autotrophic",
				term: "autotrophic",
				html: 'self feeding, not depending on parasitism or entirely on organic matter. <i>cf.</i> <a href="#heterotrophic">heterotrophic</a>',
			},
			{
				id: "awn",
				term: "awn",
				html: 'a slender, bristle-like projection, e.g. from the back or tip of the glumes and lemmas in some grasses and on the fruit of some <a href="/browse/profile/22839">Geraniaceae</a>. <i>adj.</i> awned',
			},
			{
				id: "axil",
				term: "axil",
				html: "the angle between one part of a plant and another part, e.g. a branch and a leaf. <i>adj.</i> axillary",
			},
			{
				id: "axis",
				term: "axis",
				html: "main stem of the plant or the flower-bearing portion of an inflorescence or the ovule-bearing structure in ovaries with axile placentation",
			},
		],
	},
	{
		letter: "B",
		terms: [
			{
				id: "barbate",
				term: "barbate",
				html: "bearded, having tufts of hairs",
			},
			{
				id: "barbellae",
				term: "barbellae",
				html: "short, stiff, hair-like bristles. <i>adj.</i> barbellate",
			},
			{
				id: "basal",
				term: "basal",
				html: "arising from or positioned at the base",
			},
			{
				id: "beak",
				term: "beak",
				html: "a prominent terminal projection, especially of a carpel or fruit. <i>adj.</i> beaked",
			},
			{
				id: "berry",
				term: "berry",
				html: "a fleshy or pulpy indehiscent fruit with the seed(s) embedded in the fleshy tissue of the pericarp",
			},
			{ id: "biconvex", term: "biconvex", html: "convex on both sides" },
			{
				id: "biennial",
				term: "biennial",
				html: "completing the full cycle of germination to fruiting in more than one, but not more than two years, and then dying",
			},
			{ id: "bifoliolate", term: "bifoliolate", html: "having two leaflets" },
			{
				id: "bipinnate",
				term: "bipinnate",
				html: "2-pinnate; twice pinnately divided",
			},
			{
				id: "bipinnatisect",
				term: "bipinnatisect",
				html: "2-pinnatisect; twice pinnatisectly lobed",
			},
			{
				id: "biserrate",
				term: "biserrate",
				html: "doubly serrate; with smaller regular, asymmetric teeth on the margins of larger teeth",
			},
			{
				id: "bisexual",
				term: "bisexual",
				html: 'having both sexes, as in a flower bearing both fertile anthers and a fertile ovary. <i>cf.</i> <a href="#unisexual">unisexual</a>',
			},
			{ id: "biternate", term: "biternate", html: "twice ternately divided" },
			{
				id: "blade",
				term: "blade",
				html: "lamina; part of the leaf above the sheath or petiole",
			},
			{
				id: "bract",
				term: "bract",
				html: "a leaf-like structure, usually different in form from the foliage leaves, associated with an inflorescence or flower. <i>adj.</i> bracteate",
			},
			{
				id: "bracteole",
				term: "bracteole",
				html: "a small bract-like structure borne singly or in a pair on the pedicel or calyx of a flower. <i>adj.</i> bracteolate",
			},
			{
				id: "broadly",
				term: "broadly",
				html: 'having a length:breadth ratio between 6:5 and 1:1; if the ratio is less then the shape is described as very broadly. <i>cf.</i> <a href="#narrowly">narrowly</a>',
			},
			{
				id: "bulb",
				term: "bulb",
				html: "a modified underground axis that is short and crowned by a mass of usually fleshy, imbricate scales. <i>adj.</i> bulbous",
			},
			{
				id: "bulbil",
				term: "bulbil",
				html: "a small bulb produced on aerial parts such as a leaf axil or an inflorescence",
			},
			{
				id: "burr",
				term: "burr",
				html: 'a partial infructescence, often prickly or rough, as in some <a href="/browse/profile/22803">Amaranthaceae</a> and <a href="/browse/profile/22924">Asteraceae</a>',
			},
			{
				id: "buttress",
				term: "buttress",
				html: 'supporting outgrowth from base of a tree trunk as in some <a href="/browse/profile/22877">Rhizophoraceae</a> and <a href="/browse/profile/22791">Moraceae</a>',
			},
		],
	},
	{
		letter: "C",
		terms: [
			{
				id: "caducous",
				term: "caducous",
				html: 'falling early before associated organs are mature. <i>cf.</i> <a href="#deciduous">deciduous</a>, <a href="#persistent">persistent</a>',
			},
			{
				id: "caespitose",
				term: "caespitose",
				html: "growing densely in tufts; having short, closely packed stems",
			},
			{
				id: "calcareous",
				term: "calcareous",
				html: "composed of or containing lime or limestone",
			},
			{
				id: "callus",
				term: "callus",
				html: 'see <a href="#callosity">callosity</a>',
			},
			{
				id: "callosity",
				term: "callosity",
				html: "a thickened, raised mass of hardened tissue, often formed after an injury but sometimes a normal feature, e.g. the glandular wart-like structures on the labellum of some orchids, or in grasses, the hardened, usually hairy base of the dispersal unit, usually a floret or whole spikelet. <i>pl.</i> calli, callosities. <i>adj.</i> callose",
			},
			{ id: "calyptra", term: "calyptra", html: "hooded or lidded" },
			{
				id: "calyx",
				term: "calyx",
				html: "the outermost floral whorl usually consisting of sepals or a calyx tube and calyx lobes. <i>adj.</i> calycine",
			},
			{
				id: "calyx lobe",
				term: "calyx lobe",
				html: "one of the free upper parts of the calyx which may be present when the lower part is united into a tube",
			},
			{
				id: "calyx tube",
				term: "calyx tube",
				html: 'the tubular, often cup shaped or bell shaped, fused part of the calyx when it is free from the corolla. <i>cf.</i> <a href="#floral_tube">floral tube</a>',
			},
			{
				id: "campanulate",
				term: "campanulate",
				html: "a 3-dimensional shape; bell shaped",
			},
			{
				id: "canescent",
				term: "canescent",
				html: "grey or white in colour due to a covering of short, fine grey or white hairs",
			},
			{
				id: "capitate",
				term: "capitate",
				html: "growing together in a head. Also meaning head-like as in some stigmas",
			},
			{
				id: "capitulum",
				term: "capitulum",
				html: "a dense cluster of sessile, or almost sessile, flowers or florets",
			},
			{
				id: "capsule",
				term: "capsule",
				html: "a dry fruit formed from two or more united carpels and dehiscing at maturity to release the seeds. <i>adj.</i> capsular",
			},
			{
				id: "carpel",
				term: "carpel",
				html: "an organ, generally believed to be leaf-derived, which bears 1 or more ovules, a stigma and sometimes a style. Often much modified in a syncarpous ovary. <i>adj.</i> carpellary",
			},
			{
				id: "caryopsis",
				term: "caryopsis",
				html: "the grass fruit, which has the seed coat united with the ovary wall",
			},
			{
				id: "caudate",
				term: "caudate",
				html: "having a narrow, tail-like appendage",
			},
			{
				id: "caulescent",
				term: "caulescent",
				html: "having an obvious aerial stem",
			},
			{
				id: "cauliflorus",
				term: "cauliflorus",
				html: "of flowers and fruits, borne on old wood",
			},
			{
				id: "cauline",
				term: "cauline",
				html: 'borne on the aerial part of a stem. <i>cf.</i> <a href="#radical">radical</a>',
			},
			{ id: "chartaceous", term: "chartaceous", html: "papery" },
			{
				id: "chasmogamous",
				term: "chasmogamous",
				html: 'describing flowers in which pollination takes place while the flower is open. <i>cf.</i> <a href="#cleistogamous">cleistogamous</a>',
			},
			{ id: "ciliate", term: "ciliate", html: "fringed with hairs" },
			{ id: "ciliolate", term: "ciliolate", html: "minutely ciliate" },
			{
				id: "cilium",
				term: "cilium",
				html: "a straight, usually erect hair on a margin or ridge. <i>pl.</i> cilia",
			},
			{
				id: "circinnate",
				term: "circinnate",
				html: "spirally coiled, with the tip innermost",
			},
			{
				id: "circumscissile",
				term: "circumscissile",
				html: "opening by a transverse line around the circumference",
			},
			{
				id: "cladode",
				term: "cladode",
				html: 'the modified photosynthetic stem of a plant whose foliage leaves are absent or much reduced. <i>cf.</i> <a href="#phyllode">phyllode</a>, <a href="#phylloclade">phylloclade</a>',
			},
			{
				id: "clavate",
				term: "clavate",
				html: "a 3-dimensional shape; club shaped; thickened at one end",
			},
			{
				id: "claw",
				term: "claw",
				html: "the conspicuously narrowed basal part of a flat organ",
			},
			{
				id: "cleistogamous",
				term: "cleistogamous",
				html: 'describing flowers which are self-pollinating and set fertile seed without the flower opening. <i>cf.</i> <a href="#chasmogamous">chasmogamous</a>',
			},
			{
				id: "climber",
				term: "climber",
				html: "growing more or less erect by leaning or twining around another structure",
			},
			{
				id: "cline",
				term: "cline",
				html: "a character gradient over a geographical area where one or several morphological features gradually change over a part or over the whole distribution area. <i>adj.</i> clinal",
			},
			{
				id: "coccus",
				term: "coccus",
				html: "one of the segments of a distinctly lobed fruit which becomes separate at maturity. Sometimes called a mericarp. <i>pl.</i> cocci",
			},
			{
				id: "coherent",
				term: "coherent",
				html: 'touching without organic fusion, referring to parts normally together, e.g. floral parts of the same whorl. <i>cf.</i> <a href="#adherent">adherent</a>, <a href="#adnate">adnate</a>, <a href="#connate">connate</a>',
			},
			{
				id: "column",
				term: "column",
				html: 'a structure formed by the united style, stigma and stamen(s), as in <a href="/browse/profile/22896">Asclepiadaceae</a>, <a href="/browse/profile/22923">Stylidiaceae</a> and <a href="/browse/profile/22787">Orchidaceae</a>',
			},
			{
				id: "complicate",
				term: "complicate",
				html: "conduplicate <i>q.v.</i>",
			},
			{
				id: "compound",
				term: "compound",
				html: "consisting of two or more anatomically or morphologically equivalent units",
			},
			{ id: "compressed", term: "compressed", html: "flattened" },
			{
				id: "concolorous",
				term: "concolorous",
				html: 'uniformly coloured, as in upper and lower surfaces. <i>cf.</i> <a href="#discolorous">discolorous</a>',
			},
			{
				id: "conduplicate",
				term: "conduplicate",
				html: "folded together lengthwise",
			},
			{
				id: "cone",
				term: "cone",
				html: 'a reproductive structure composed of an axis (branch) bearing sterile bract-like organs and seed or pollen bearing structures. Strictly refers to the Gymnospermae or Lycopodiales but frequently used for the fruiting spike in <a href="/browse/profile/22788">Casuarinaceae</a> and flowering and fruiting structure in some <a href="/browse/profile/22793">Proteaceae</a>',
			},
			{
				id: "conic",
				term: "conic",
				html: "a 3-dimensional shape; cone shaped, attached at the broader end",
			},
			{
				id: "connate",
				term: "connate",
				html: 'fused to another organ of the same kind. <i>cf.</i> <a href="#adherent">adherent</a>, <a href="#adnate">adnate</a>, <a href="#coherent">coherent</a>',
			},
			{
				id: "connective",
				term: "connective",
				html: "the tissue separating two lobes of an anther",
			},
			{
				id: "conspecific",
				term: "conspecific",
				html: "within or belonging to the same species",
			},
			{
				id: "contiguous",
				term: "contiguous",
				html: "neighbouring parts being in contact but not fusing",
			},
			{
				id: "convolute",
				term: "convolute",
				html: "an arrangement of petals in a bud where each has one side overlapping the neighbouring petal",
			},
			{
				id: "cordate",
				term: "cordate",
				html: "a 2-dimensional shape; heart shaped in outline, i.e. having the base broad and distinctly notched",
			},
			{ id: "coriaceous", term: "coriaceous", html: "leathery" },
			{
				id: "corm",
				term: "corm",
				html: "a very short, broad, firm-fleshed, subterranean stem which produces aerial stems, leaves and flowers. <i>adj.</i> cormous",
			},
			{
				id: "cormel",
				term: "cormel",
				html: "a miniature corm produced in leaf axils",
			},
			{
				id: "corolla",
				term: "corolla",
				html: "the floral whorl inside the calyx, usually consisting of petals or a corolla tube and corolla lobes. <i>adj.</i> corolline",
			},
			{
				id: "coroniform",
				term: "coroniform",
				html: 'crown shaped, as in the pappus of <a href="/browse/profile/22924">Asteraceae</a> which may be coroniform when the membranous scales are connate',
			},
			{
				id: "corymb",
				term: "corymb",
				html: "an inflorescence, usually a raceme, in which the flowers, through unequal pedicels, are in one horizontal plane. <i>adj.</i> corymbose",
			},
			{
				id: "costa",
				term: "costa",
				html: "a thickened, linear ridge or the midrib of the pinna in ferns. <i>adj.</i> costate",
			},
			{
				id: "cotyledon",
				term: "cotyledon",
				html: 'the primary ("seed") leaf, each seedling having one or two, rarely more',
			},
			{
				id: "crenate",
				term: "crenate",
				html: "with obtuse or rounded teeth which either point forwards or are perpendicular to the margin",
			},
			{ id: "crenulate", term: "crenulate", html: "minutely crenate" },
			{
				id: "crisped",
				term: "crisped",
				html: 'very strongly undulate; margins which are wavy in a vertical plane, the waves themselves with secondary waves. <i>cf.</i> <a href="#undulate">undulate</a>',
			},
			{
				id: "crustaceous",
				term: "crustaceous",
				html: "hard, thin and brittle",
			},
			{
				id: "culm",
				term: "culm",
				html: "the aerial stem of grasses, sedges, rushes and other monocots, bearing the cauline leaves and the inflorescence",
			},
			{
				id: "cultivar",
				term: "cultivar",
				html: "cultivated variety; an assemblage of cultivated individuals distinguished by any characters significant for the purposes of agriculture, forestry or horticulture, and which, when reproduced, retains its distinguishing features",
			},
			{
				id: "cuneate",
				term: "cuneate",
				html: "a 2-dimensional shape; obtriangular, i.e. wedge shaped",
			},
			{
				id: "cusp",
				term: "cusp",
				html: 'an elongated, usually rigid, acute point. <i>cf.</i> <a href="#mucro">mucro</a>',
			},
			{
				id: "cuspidate",
				term: "cuspidate",
				html: 'somewhat abruptly and sharply concave and constricted into a cusp. <i>cf.</i> <a href="#mucronate">mucronate</a>',
			},
			{
				id: "cuspidulate",
				term: "cuspidulate",
				html: 'constricted into a minute cusp. <i>cf.</i> <a href="#cuspidate">cuspidate</a>',
			},
			{
				id: "cylindric",
				term: "cylindric",
				html: 'a 3-dimensional shape; tubular or rod shaped with a length:breadth ratio of 2:1 to 3:2. <i>cf.</i> <a href="#narrowly">narrowly</a>, <a href="#broadly">broadly</a>',
			},
			{ id: "cymbiform", term: "cymbiform", html: "boat shaped" },
			{
				id: "cyme",
				term: "cyme",
				html: "an inflorescence in which each flower, in turn, is formed at the tip of a growing axis, further flowers being formed on branches arising below. <i>adj.</i> cymose",
			},
		],
	},
	{
		letter: "D",
		terms: [
			{
				id: "decorticate",
				term: "decorticate",
				html: "to remove the bark, rind or husk from; to strip of its bark; to come off as a skin",
			},
			{
				id: "decumbent",
				term: "decumbent",
				html: 'spreading horizontally with the apex growing upwards, referring to stems. <i>cf.</i> <a href="#ascending">ascending</a>, <a href="#procumbent">procumbent</a>',
			},
			{
				id: "decurrent",
				term: "decurrent",
				html: "having the leaf base prolonged down the stem as a winged expansion or rib",
			},
			{
				id: "decussate",
				term: "decussate",
				html: "having paired organs with successive pairs at right angles to give four rows",
			},
			{ id: "deflexed", term: "deflexed", html: "bent downwards" },
			{
				id: "dehiscent",
				term: "dehiscent",
				html: 'breaking open at maturity to release the contents. <i>cf.</i> <a href="#indehiscent">indehiscent</a>',
			},
			{
				id: "dendritic",
				term: "dendritic",
				html: "branching from a main stem or axis; resembling the branching of a tree",
			},
			{
				id: "dentate",
				term: "dentate",
				html: "with sharp, spreading, rather coarse teeth standing out from the margin",
			},
			{ id: "denticulate", term: "denticulate", html: "finely dentate" },
			{
				id: "depressed",
				term: "depressed",
				html: "flattened as if pressed down from the top or end; applied to 2 or 3-dimensional shapes, e.g. ovate and obovate or ovoid and obovoid which have a length:breadth ratio of less than 2:3",
			},
			{
				id: "dichasium",
				term: "dichasium",
				html: "a cyme in which the branches are opposite and approximately equal. <i>pl.</i> dichasia. <i>adj.</i> dichasial",
			},
			{
				id: "dichotomous",
				term: "dichotomous",
				html: "divided almost equally into two parts",
			},
			{
				id: "digitate",
				term: "digitate",
				html: "having parts arranged like the fingers on a hand",
			},
			{
				id: "dimorphic",
				term: "dimorphic",
				html: 'with two forms, e.g. having stamens of two different lengths or having two kinds of leaves. <i>cf.</i> <a href="#uniform">uniform</a>',
			},
			{
				id: "dioecious",
				term: "dioecious",
				html: 'having male and female unisexual flowers on different plants. <i>cf.</i> <a href="#monoecious">monoecious</a>',
			},
			{
				id: "disc",
				term: "disc",
				html: 'the usually disc shaped receptacle of the head in <a href="/browse/profile/22924">Asteraceae</a>. Also the fleshy nectariferous organ which is sometimes annular or lobed and developed usually between the stamens and ovary. Also used for the enlarged style-end in <a href="/browse/profile/22793">Proteaceae</a>',
			},
			{
				id: "disc floret",
				term: "disc floret",
				html: 'a tubular 4 or 5-toothed or lobed floret on the disc of an inflorescence, i.e. head of <a href="/browse/profile/22924">Asteraceae</a>',
			},
			{
				id: "disciform",
				term: "disciform",
				html: 'describing an inflorescence, i.e. head of <a href="/browse/profile/22924">Asteraceae</a> with central disc florets and marginal female florets which have a reduced inconspicuous slender tubular corolla without a ligule; or an inflorescence with only such reduced female florets. <i>cf.</i> <a href="#discoid">discoid</a>, <a href="#radiate">radiate</a>',
			},
			{
				id: "discoid",
				term: "discoid",
				html: 'resembling a disc; a solid structure with two convex faces. Used in the <a href="/browse/profile/22924">Asteraceae</a> to describe a head which has only disc florets present. <i>cf.</i> <a href="#disciform">disciform</a>, <a href="#radiate">radiate</a>',
			},
			{
				id: "discolorous",
				term: "discolorous",
				html: 'having two colours, e.g. the lower leaf surface distinctly different in colour from the upper. <i>cf.</i> <a href="#concolorous">concolorous</a>',
			},
			{
				id: "distal",
				term: "distal",
				html: 'end of any structure farthest from the point of attachment. <i>cf.</i> <a href="#proximal">proximal</a>',
			},
			{
				id: "distichous",
				term: "distichous",
				html: "two-ranked, arranged in two diametrically opposite rows",
			},
			{ id: "divaricate", term: "divaricate", html: "widely spreading" },
			{
				id: "drupe",
				term: "drupe",
				html: "a 1-celled fruit with one or two seeds enclosed by a stony layer (endocarp) which is embedded in succulent tissue (mesocarp) surrounded by a thin outer skin (epicarp). <i>adj.</i> drupaceous",
			},
			{ id: "duricrust", term: "duricrust", html: "" },
		],
	},
	{
		letter: "E",
		terms: [
			{
				id: "echinate",
				term: "echinate",
				html: "bearing stiff, stout, prickly hairs",
			},
			{
				id: "eglandular",
				term: "eglandular",
				html: 'without glands. <i>cf.</i> <a href="#gland">glandular</a>',
			},
			{
				id: "ellipsoid",
				term: "ellipsoid",
				html: 'a 3-dimensional shape; elliptic in outline and with a length:breadth ratio between 3:2 and 2:1. <i>cf.</i> <a href="#narrowly">narrowly</a>, <a href="#broadly">broadly</a>',
			},
			{
				id: "elliptic",
				term: "elliptic",
				html: 'a 2-dimensional shape; oval in outline and with a length:breadth ratio between 3:2 and 2:1. <i>cf.</i> <a href="#narrowly">narrowly</a>, <a href="#broadly">broadly</a>',
			},
			{ id: "elongate", term: "elongate", html: "lengthened; stretched out" },
			{
				id: "emarginate",
				term: "emarginate",
				html: 'having a broad, shallow notch at the apex. <i>cf.</i> <a href="#retuse">retuse</a>',
			},
			{
				id: "endemic",
				term: "endemic",
				html: "having a natural distribution confined to a particular geographical region",
			},
			{
				id: "endocarp",
				term: "endocarp",
				html: 'the innermost layer of the fruit wall, derived from the innermost layer of the carpel wall. <i>cf.</i> <a href="#exocarp">exocarp</a>, <a href="#mesocarp">mesocarp</a>, <a href="#pericarp">pericarp</a>',
			},
			{ id: "entire", term: "entire", html: "without any incisions or teeth" },
			{ id: "ephemeral", term: "ephemeral", html: "short-lived" },
			{
				id: "epicalyx",
				term: "epicalyx",
				html: "a whorl of bracts, just below or joined to the calyx, resembling a second calyx",
			},
			{ id: "epicormic", term: "epicormic", html: "attached to the corm" },
			{ id: "epiparasite", term: "epiparasite", html: "" },
			{ id: "epipetalous", term: "epipetalous", html: "borne on the petals" },
			{
				id: "epiphyte",
				term: "epiphyte",
				html: 'a plant growing on, but not parasitic on, another plant, e.g. some <a href="/browse/profile/22787">Orchidaceae</a>. <i>adj.</i> epiphytic',
			},
			{ id: "erect", term: "erect", html: "upright; perpendicular" },
			{
				id: "exocarp",
				term: "exocarp",
				html: 'the outermost layer of the fruit wall, derived from the outermost layer of the carpel wall. Sometimes called epicarp. <i>cf.</i> <a href="#endocarp">endocarp</a>, <a href="#mesocarp">mesocarp</a>, <a href="#pericarp">pericarp</a>',
			},
			{
				id: "exserted",
				term: "exserted",
				html: 'protruding beyond some enclosing organ, e.g. referring to stamens which project beyond the corolla or perianth, or to valves which extend beyond the rim of a capsular fruit. Sometimes the stamens are not actually longer than the corolla or perianth but are exserted due to the spreading of the segments. <i>cf.</i> <a href="#included">included</a>',
			},
			{
				id: "exstipulate",
				term: "exstipulate",
				html: 'without stipules. <i>cf.</i> <a href="#stipule">stipulate</a>',
			},
			{
				id: "extrorse",
				term: "extrorse",
				html: 'turned outwards or away from the axis. In the case of anthers, dehiscing longitudinally outwards. <i>cf.</i> <a href="#introrse">introrse</a>, <a href="#latrorse">latrorse</a>',
			},
			{
				id: "eye",
				term: "eye",
				html: 'a distinctly pigmented area, e.g. a brightly coloured spot, usually near the centre of the standard of some flowers of <a href="/browse/profile/22838">Papilionaceae</a>; also refers to the scale-like leaves and dormant axillary buds of a tuber',
			},
		],
	},
	{
		letter: "F",
		terms: [
			{ id: "falcate", term: "falcate", html: "sickle shaped" },
			{
				id: "fascicle",
				term: "fascicle",
				html: "a cluster. <i>adj.</i> fasciculate",
			},
			{ id: "ferruginous", term: "ferruginous", html: "rust coloured" },
			{
				id: "fertile",
				term: "fertile",
				html: 'provided with functional sexual parts which are capable of fertilisation and seed production. <i>cf.</i> <a href="#sterile">sterile</a>',
			},
			{
				id: "filament",
				term: "filament",
				html: "the stalk of a stamen below the point of attachment to the anther",
			},
			{ id: "filiform", term: "filiform", html: "thread-like" },
			{ id: "fimbriate", term: "fimbriate", html: "fringed" },
			{ id: "flaccid", term: "flaccid", html: "limp and weak" },
			{
				id: "flexuose",
				term: "flexuose",
				html: "zig-zagging, often referring to a stem",
			},
			{
				id: "floccose",
				term: "floccose",
				html: "covered with tufts of soft woolly hairs that usually rub off readily",
			},
			{
				id: "floral_tube",
				term: "floral tube",
				html: "the part of the flower enveloping an ovary and formed by the fusion of the calyx tube, corolla tube and sometimes stamen filaments and receptacle. Variously referred to elsewhere as calyx tube, perigynium or hypanthium",
			},
			{
				id: "floret",
				term: "floret",
				html: 'one of the small individual flowers of the <a href="/browse/profile/22924">Asteraceae</a> or the reduced flower of the grasses, including the lemma and palea',
			},
			{
				id: "flower",
				term: "flower",
				html: "the sexual reproductive structure of the angiosperms, typically consisting of gynoecium, androecium and perianth or calyx and/or corolla and the axis bearing these parts",
			},
			{ id: "foliar", term: "foliar", html: "pertaining to a leaf" },
			{
				id: "-foliolate",
				term: "-foliolate",
				html: "used with a number prefix to denote the number of leaflets",
			},
			{ id: "foliose", term: "foliose", html: "leafy" },
			{
				id: "follicle",
				term: "follicle",
				html: "a dry fruit, derived from a single carpel and dehiscing along one suture",
			},
			{ id: "forb", term: "forb", html: 'See <a href="#herb">herb</a>' },
			{ id: "frond", term: "frond", html: "the leaf of a fern or cycad" },
			{
				id: "fruit",
				term: "fruit",
				html: "seed-bearing structure formed from the ripened ovary after flowering",
			},
			{
				id: "fusiform",
				term: "fusiform",
				html: "a 3-dimensional shape; spindle shaped, i.e. is circular in cross-section and tapering at both ends",
			},
		],
	},
	{
		letter: "G",
		terms: [
			{
				id: "gametophyte",
				term: "gametophyte",
				html: 'a plant bearing sexual organs; in ferns a small discrete plant, very different from the sporophyte, also known as the prothallus. <i>cf.</i> <a href="#sporophyte">sporophyte</a>',
			},
			{
				id: "geophyte",
				term: "geophyte",
				html: "a plant with an underground storage organ, e.g. a tuber, bulb or rhizome, and with an annually renewed aerial shoot",
			},
			{ id: "gilgai", term: "gilgai", html: "" },
			{ id: "glabrescent", term: "glabrescent", html: "becoming glabrous" },
			{ id: "glabrous", term: "glabrous", html: "without hairs" },
			{
				id: "gland",
				term: "gland",
				html: 'a secretory structure, e.g. a nectary, extra-floral nectary or a gland tipped, hair-like or wart-like organ. <i>adj.</i> glandular. <i>cf.</i> <a href="#eglandular">eglandular</a>',
			},
			{
				id: "glaucous",
				term: "glaucous",
				html: "blue-green in colour, with a whitish bloom",
			},
			{
				id: "globular",
				term: "globular",
				html: "a 3-dimensional shape; spherical or orbicular; circular in outline",
			},
			{
				id: "glume",
				term: "glume",
				html: 'one of the two bracts at the base of the grass spikelet, called the lower and upper glumes, due to their position on the rachilla. Also used in <a href="/browse/profile/22884">Apiaceae</a>, <a href="/browse/profile/22752">Cyperaceae</a> for the very small bracts on the spikelet in which each flower is subtended by one floral glume and in which there are often several empty glumes at the base. <i>adj.</i> glumaceous',
			},
			{
				id: "gneiss",
				term: "gneiss",
				html: "a metamorphic rock composed, like granite, of quartz, feldspar or orthoclase, and mica but distinguished from it by its foliated or laminated structure",
			},
			{
				id: "gymnosperm",
				term: "gymnosperm",
				html: 'a member of the division of seed plants with the ovules and hence seeds, borne on a sporophyll or cone scale, and not borne in an ovary. <i>cf.</i> <a href="#angiosperm">angiosperm</a>',
			},
			{
				id: "gynoecium",
				term: "gynoecium",
				html: "the female part of a flower; a collective term for the carpel or carpels",
			},
			{
				id: "gynomonoecious",
				term: "gynomonoecious",
				html: 'having female flowers and bisexual flowers on each individual plant. <i>cf.</i> <a href="#andromonoecious">andromonoecious</a>',
			},
			{
				id: "gypsum",
				term: "gypsum",
				html: "hydreous calcium sulphate, resembling chalk",
			},
		],
	},
	{
		letter: "H",
		terms: [
			{
				id: "habit",
				term: "habit",
				html: "the growth form of a plant, comprising its size, shape, texture and stem orientation",
			},
			{
				id: "halophyte",
				term: "halophyte",
				html: "a plant adapted to living in highly saline habitats; a plant that accumulates high concentrations of salt in its tissues. <i>adj.</i> halophytic",
			},
			{
				id: "hastate",
				term: "hastate",
				html: "with a pair of basal lobes which flare outwards; refers to a flat organ, most commonly a leaf",
			},
			{
				id: "herb",
				term: "herb",
				html: "a plant which is non-woody or woody at the base only, the above ground stems usually being ephemeral. <i>adj.</i> herbaceous, <i>q.v.</i>",
			},
			{
				id: "herbaceous",
				term: "herbaceous",
				html: "herb-like; often applied to bracts, bracteoles or floral parts that are green and soft in texture",
			},
			{
				id: "hermaphrodite",
				term: "hermaphrodite",
				html: "bisexual, bearing flowers with both androecium and gynoecium in the same flower. <i>adj.</i> hermaphroditic",
			},
			{
				id: "heterogamous",
				term: "heterogamous",
				html: 'bearing separate male and female flowers or florets in an inflorescence or flower head, e.g. some <a href="/browse/profile/22924">Asteraceae</a> in which the ray florets may be neuter or unisexual and the disk florets may be bisexual. <i>cf.</i> <a href="#homogamous">homogamous</a>',
			},
			{
				id: "heteromorphous",
				term: "heteromorphous",
				html: 'with two or more distinct forms. <i>cf.</i> <a href="#homomorphous">homomorphous</a>',
			},
			{
				id: "heterosporous",
				term: "heterosporous",
				html: 'producing spores of 2 sizes, the larger giving rise to megagametophytes (female), the smaller giving rise to microgametophytes (male). Applied to the ferns and fern allies. <i>cf.</i> <a href="#homosporous">homosporous</a>',
			},
			{
				id: "hirsute",
				term: "hirsute",
				html: "with long and rather coarse or stiff hairs, the hairs being less rigid and erect than when referred to as hispid",
			},
			{
				id: "hispid",
				term: "hispid",
				html: "with stout, rigid or bristly, erect hairs",
			},
			{
				id: "hoary",
				term: "hoary",
				html: "covered with a greyish layer of very short, closely interwoven hairs",
			},
			{
				id: "homochromous",
				term: "homochromous",
				html: 'of the same colour; usually used to describe those <a href="/browse/profile/22924">Asteraceae</a> that bear a 1-coloured inflorescence, i.e. head, the disc and ray florets being the same colour. <i>cf.</i> <a href="#heterochromous">heterochromous</a>',
			},
			{
				id: "homogamous",
				term: "homogamous",
				html: 'bearing one kind of flower unit rather than separate male and female flower units, e.g. some <a href="/browse/profile/22924">Asteraceae</a> where all of the florets in an inflorescence or flower head are bisexual. <i>cf.</i> <a href="#heterogamous">heterogamous</a>',
			},
			{
				id: "homomorphous",
				term: "homomorphous",
				html: 'uniform, with only one form. <i>cf.</i> <a href="#heteromorphous">heteromorphous</a>',
			},
			{
				id: "homosporous",
				term: "homosporous",
				html: 'producing spores of the same size and sex. Applied to the ferns and fern allies. <i>cf.</i> <a href="#heterosporous">heterosporous</a>',
			},
			{
				id: "hybrid",
				term: "hybrid",
				html: "the offspring of the sexual union of plants belonging to different taxa",
			},
			{
				id: "hydrophilous",
				term: "hydrophilous",
				html: "water loving; requiring water in order to be fertilized, referring to many aquatic plants",
			},
			{ id: "hypanthium", term: "hypanthium", html: "see floral tube" },
		],
	},
	{
		letter: "I",
		terms: [
			{
				id: "imbricate",
				term: "imbricate",
				html: 'closely packed and overlapping. <i>cf.</i> <a href="#valvate">valvate</a>',
			},
			{
				id: "imparipinnate",
				term: "imparipinnate",
				html: 'pinnately compound with a single terminal leaflet and hence with an odd number of leaflets. <i>cf.</i> <a href="#paripinnate">paripinnate</a>',
			},
			{
				id: "incised",
				term: "incised",
				html: "cut jaggedly with very deep teeth",
			},
			{
				id: "included",
				term: "included",
				html: 'not protruding beyond some enclosing organ, e.g. stamens which do not project beyond the corolla or to valves which do not extend beyond the rim of a capsular fruit. <i>cf.</i> <a href="#exserted">exserted</a>',
			},
			{
				id: "incurved",
				term: "incurved",
				html: "curved inward; curved towards the base or apex",
			},
			{
				id: "indefinite",
				term: "indefinite",
				html: "numerous and variable in number",
			},
			{
				id: "indehiscent",
				term: "indehiscent",
				html: 'not opening or splitting to release the contents at maturity. <i>cf.</i> <a href="#dehiscent">dehiscent</a>',
			},
			{
				id: "indumentum",
				term: "indumentum",
				html: 'the type of hairiness commonly found on external parts of plants. <i>cf.</i> <a href="#vestiture">vestiture</a>',
			},
			{
				id: "indurate",
				term: "indurate",
				html: "hardened, often the hardening developed only at maturity",
			},
			{
				id: "indusium",
				term: "indusium",
				html: 'tissue covering the sorus of a fern. Also used for the modified style end or pollen-cup of some <a href="/browse/profile/22922">Goodeniaceae</a> (including <a href="/browse/profile/22136">Brunoniaceae</a>). <i>adj.</i> indusiate',
			},
			{
				id: "inferior",
				term: "inferior",
				html: 'a flower in which the ovary is fused with the floral tube and the sepals, petals and stamens are inserted above most of the ovary. <i>cf.</i> <a href="#superior">superior</a>',
			},
			{
				id: "inflated",
				term: "inflated",
				html: 'enlarged and hollow except in the case of a fruit which may contain a seed. <i>cf.</i> <a href="#swollen">swollen</a>',
			},
			{
				id: "inflexed",
				term: "inflexed",
				html: "bent or turned downwards, towards the axis",
			},
			{
				id: "inflorescence",
				term: "inflorescence",
				html: "the arrangement of flowers in relation to the axis and to each other",
			},
			{
				id: "internode",
				term: "internode",
				html: "the part of an axis between two successive nodes, joints or point of attachment of the leaves",
			},
			{ id: "intricate", term: "intricate", html: "entangled" },
			{
				id: "introduced",
				term: "introduced",
				html: "not indigenous; not native to the area in which it now occurs",
			},
			{
				id: "introrse",
				term: "introrse",
				html: 'turned inwards or towards the axis. In the case of anthers, dehiscing longitudinally inwards. <i>cf.</i> <a href="#extrorse">extrorse</a>, <a href="#latrorse">latrorse</a>',
			},
			{
				id: "involucre",
				term: "involucre",
				html: "a large bract or whorl of bracts surrounding a flower or an entire inflorescence",
			},
			{
				id: "involute",
				term: "involute",
				html: "with the margins inrolled on the upper (adaxial) surface, referring to a leaf or other flat organ",
			},
			{
				id: "ironstone",
				term: "ironstone",
				html: "the name given to various hard iron-ores containing admixtures of silica, clay, etc",
			},
		],
	},
	{
		letter: "J",
		terms: [
			{
				id: "jugate",
				term: "jugate",
				html: "of a pinnate leaf; having leaflets in pairs",
			},
			{
				id: "juvenile",
				term: "juvenile",
				html: "young or immature, used here for leaves formed on a young plant which are different in morphology from those formed on an older plant",
			},
		],
	},
	{
		letter: "K",
		terms: [
			{
				id: "kaolin",
				term: "kaolin",
				html: "a fine white clay produced by the decomposition of feldspar",
			},
			{
				id: "keel",
				term: "keel",
				html: 'a boat shaped structure, with a prominent longitudinal ridge, or, in the <a href="/browse/profile/22838">Papilionaceae</a>, the part of the corolla formed by the fusion of the lower edge of the two abaxial petals. <i>adj.</i> keeled. <i>cf.</i> <a href="#standard">standard</a>, <a href="#wing">wing</a>',
			},
		],
	},
	{
		letter: "L",
		terms: [
			{
				id: "labellum",
				term: "labellum",
				html: "the usually modified, adaxial, inner perianth segment of the orchid flower which by torsion of the ovary is usually abaxial",
			},
			{
				id: "laciniate",
				term: "laciniate",
				html: "fringed; having slender, narrow, pointed lobes",
			},
			{
				id: "lamina",
				term: "lamina",
				html: 'the usually flattened blade of a leaf or frond. Also used here for the limb, the flattened part of the ligulate floret of <a href="/browse/profile/22924">Asteraceae</a>. <i>pl.</i> laminae',
			},
			{
				id: "lanate",
				term: "lanate",
				html: "covered with long hairs which are loosely curled together like wool",
			},
			{
				id: "lanceolate",
				term: "lanceolate",
				html: "lance shaped, much longer than wide, the widest point below the middle",
			},
			{
				id: "laterite",
				term: "laterite",
				html: "a red, porous, ferruginous rock",
			},
			{
				id: "latex",
				term: "latex",
				html: "a milky, clear or sometimes coloured sap of diverse composition found in some plants",
			},
			{
				id: "latrorse",
				term: "latrorse",
				html: 'turned sideways, i.e. not towards or away from the axis. In the case of anthers, dehiscing longitudinally on the side. <i>cf.</i> <a href="#extrorse">extrorse</a>, <a href="#introrse">introrse</a>',
			},
			{
				id: "leaflet",
				term: "leaflet",
				html: "one of the ultimate segments of a compound leaf",
			},
			{
				id: "lemma",
				term: "lemma",
				html: "the lower of two bracts of a grass floret, usually enclosing the palea, lodicules, stamens and ovary",
			},
			{
				id: "lenticel",
				term: "lenticel",
				html: "a lens shaped dot or pit on young bark, through which gaseous exchange may occur",
			},
			{
				id: "lenticular",
				term: "lenticular",
				html: "shaped like a biconvex lens",
			},
			{ id: "liane", term: "liane", html: "a woody climbing or twining plant" },
			{
				id: "lignotuber",
				term: "lignotuber",
				html: "a woody, usually underground, rootstock often giving rise to numerous aerial stems",
			},
			{
				id: "ligulate",
				term: "ligulate",
				html: 'small and tongue shaped or with a little tongue shaped appendage or ligule, <i>q.v.</i> Also applied to the florets of the <a href="/browse/profile/22924">Asteraceae</a> which have a single small tongue shaped corolla lobe',
			},
			{
				id: "ligule",
				term: "ligule",
				html: 'outgrowth from the inner junction of the grass leaf sheath and blade, often membranous, sometimes represented by a fringe of hairs. Also a small, membranous, triangular organ on the adaxial side of the fertile leaf base in Isoetes or the narrow, upper part of a reduced petal in some <a href="/browse/profile/22864">Sterculiaceae</a> or the single corolla lobe of a floret of <a href="/browse/profile/22924">Asteraceae</a>. <i>cf.</i> <a href="#ligulate">ligulate</a>',
			},
			{
				id: "limb",
				term: "limb",
				html: 'the expanded portion of a flat organ above the claw. Also used here for the expanded portion of the calyx tube or the corolla tube, e.g. in the <a href="/browse/profile/22884">Apiaceae</a> and <a href="/browse/profile/22906">Solanaceae</a>',
			},
			{
				id: "linear",
				term: "linear",
				html: "a 2-dimensional shape: narrowly rectangular with parallel sides and a length:breadth ratio of at least 12:1",
			},
			{ id: "linguiform", term: "linguiform", html: "tongue shaped" },
			{
				id: "lobe",
				term: "lobe",
				html: 'a usually rounded or pointed projecting part, usually one of two or more, each separated by a fissure or sinus. The terms calyx lobe, corolla lobe and floral lobe are used here for the projections of the calyx, corolla or floral tube. <i>cf.</i> <a href="#segment">segment</a>',
			},
			{
				id: "loose",
				term: "loose",
				html: "lax or not crowded; with distant or scattered units",
			},
			{
				id: "lyrate",
				term: "lyrate",
				html: "pinnately lobed, with the terminal lobe the largest and the laterals progressively smaller towards the base",
			},
		],
	},
	{
		letter: "M",
		terms: [
			{
				id: "mallee",
				term: "mallee",
				html: "a growth habit in which several to many woody stems arise separately from a lignotuber; usually applied to certain low-growing species of <i>Eucalyptus</i>",
			},
			{
				id: "mangrove",
				term: "mangrove",
				html: "coastal trees or shrubs subject to periodic tidal inundation, rarely occurring in fresh water, often with modified roots, often viviparous; plant community in tidal stretches of the mouth of some rivers containing mangrove species",
			},
			{
				id: "margin",
				term: "margin",
				html: "(in leaves); the edge of the leaf blade",
			},
			{
				id: "megasporangium",
				term: "megasporangium",
				html: 'the sporangium containing megaspores. <i>cf.</i> <a href="#microsporangium">microsporangium</a>',
			},
			{
				id: "megaspore",
				term: "megaspore",
				html: 'the large spore which may develop into the female gametophyte in heterosporous ferns and fern allies. <i>cf.</i> <a href="#microspore">microspore</a>',
			},
			{
				id: "mericarp",
				term: "mericarp",
				html: 'a 1-seeded portion of an initially syncarpous fruit which splits apart at maturity, e.g. in the <a href="/browse/profile/22884">Apiaceae</a>. Sometimes called a coccus, <i>q.v.</i>',
			},
			{
				id: "-merous",
				term: "-merous",
				html: "used with a number prefix to denote the basic number of the 3 outer floral whorls, e.g. a 5-merous flower may have 5 sepals, 10 petals and 15 stamens",
			},
			{
				id: "mesocarp",
				term: "mesocarp",
				html: 'the middle layer of the fruit wall derived from the middle layer of the carpel wall. <i>cf.</i> <a href="#endocarp">endocarp</a>, <a href="#exocarp">exocarp</a>, <a href="#pericarp">pericarp</a>',
			},
			{
				id: "microsporangium",
				term: "microsporangium",
				html: 'the sporangium containing microspores. <i>cf.</i> <a href="#megasporangium">megasporangium</a>',
			},
			{
				id: "microspore",
				term: "microspore",
				html: 'a small spore which gives rise to the male gametophyte in heterosporous pteridophytes. Also used by some authors for a pollen grain. <i>cf.</i> <a href="#megaspore">megaspore</a>',
			},
			{
				id: "midvein",
				term: "midvein",
				html: "the main vascular supply of a simple leaf blade or lamina",
			},
			{
				id: "minni-ritchi-bark",
				term: "minni-ritchi bark",
				html: 'reddish bark exfoliating in narrow, curled strips. Usually only applied to certain species of <i><a href="/browse/profile/21511">Acacia</a></i> or <i><a href="/browse/profile/21824">Eucalyptus</a></i>',
			},
			{
				id: "monoecious",
				term: "monoecious",
				html: 'having both male and female unisexual flowers on the same individual plant. <i>cf.</i> <a href="#dioecious">dioecious</a>',
			},
			{
				id: "monopodial",
				term: "monopodial",
				html: 'with a persistent terminal growing point producing many lateral organs progressively. <i>cf.</i> <a href="#sympodial">sympodial</a>',
			},
			{
				id: "monotypic",
				term: "monotypic",
				html: "of a genus with one species or a family with one genus; in general, applied to any taxon with only one immediately subordinate taxon",
			},
			{
				id: "mucilage",
				term: "mucilage",
				html: "a soft, moist, viscous secretion. <i>adj.</i> mucilaginous",
			},
			{ id: "mucous", term: "mucous", html: "slimy" },
			{
				id: "mucro",
				term: "mucro",
				html: 'a stiff or sharp, short projection of the midvein abruptly terminating an organ. <i>cf.</i> <a href="#cusp">cusp</a>',
			},
			{
				id: "mucronate",
				term: "mucronate",
				html: 'abruptly tipped with a mucro, accompanied or not by a small amount of leaf tissue. <i>cf.</i> <a href="#cuspidate">cuspidate</a>, <a href="#muticous">muticous</a>',
			},
			{
				id: "mucronulate",
				term: "mucronulate",
				html: "with a very small mucro; a diminutive of mucronate",
			},
			{
				id: "muricate",
				term: "muricate",
				html: 'with numerous short hard outgrowths. <i>cf.</i> <a href="#papilla">papillose</a>',
			},
			{
				id: "muriculate",
				term: "muriculate",
				html: "with numerous minute hard outgrowths; a diminutive of muricate",
			},
			{
				id: "muticous",
				term: "muticous",
				html: 'blunt, lacking awn or point. <i>cf.</i> <a href="#mucronate">mucronate</a>',
			},
		],
	},
	{
		letter: "N",
		terms: [
			{
				id: "narrowly",
				term: "narrowly",
				html: "having a length:breadth ratio between 3:1 and 6:1; if the ratio is more than 6:1 then the shape is described as very narrowly, except in the case of very narrowly oblong which is termed linear",
			},
			{
				id: "native",
				term: "native",
				html: "a plant indigenous to the locality",
			},
			{
				id: "nectariferous",
				term: "nectariferous",
				html: "having one or more nectaries",
			},
			{
				id: "nectary",
				term: "nectary",
				html: "a secretory organ producing nectar; commonly in a flower, sometimes on leaves, fronds or stems",
			},
			{
				id: "nut",
				term: "nut",
				html: "dry indehiscent 1-celled fruit with a hard pericarp",
			},
		],
	},
	{
		letter: "O",
		terms: [
			{
				id: "ob-",
				term: "ob-",
				html: "prefix meaning inversely or opposite to",
			},
			{
				id: "obconic",
				term: "obconic",
				html: "a 3-dimensional shape; cone shaped, attached at the narrower end",
			},
			{
				id: "obcordate",
				term: "obcordate",
				html: "a 2-dimensional shape; broad and notched at the tip; heart shaped but attached at the pointed end",
			},
			{
				id: "obdeltate",
				term: "obdeltate",
				html: "a 2-dimensional shape; deltate with the broadest part at the apex",
			},
			{
				id: "oblong",
				term: "oblong",
				html: 'a 2-dimensional shape; rectangular with a length:breadth ratio between 3:2 and 2:1. <i>cf.</i> <a href="#narrowly">narrowly</a>, <a href="#broadly">broadly</a>',
			},
			{
				id: "obovate",
				term: "obovate",
				html: 'a 2-dimensional shape: similar to ovate but attached at the narrower end and with a length:breadth ratio between 3:2 and 2:1. <i>cf.</i> <a href="#narrowly">narrowly</a>, <a href="#broadly">broadly</a>',
			},
			{
				id: "obpyramidal",
				term: "obpyramidal",
				html: "a 3-dimensional shape; resembling a 4-sided pyramid attached at the apex with the square base facing away from the attachment",
			},
			{
				id: "obpyriform",
				term: "obpyriform",
				html: 'a 3-dimensional shape; resembling a pear which is attached at the narrower end. <i>cf.</i> <a href="#pyriform">pyriform</a>',
			},
			{
				id: "obspathulate",
				term: "obspathulate",
				html: 'a 2-dimensional shape; resembling a spoon attached at the broadest end and with a length:breadth ratio between 3:2 and 2:1. <i>cf.</i> <a href="#spathulate">spathulate</a>',
			},
			{
				id: "obtriangular",
				term: "obtriangular",
				html: 'a 2-dimensional shape; triangular, attached at the apex and with a length:breadth ratio between 3:2 and 2:1. <i>cf.</i> <a href="#triangular">triangular</a>',
			},
			{
				id: "obtrullate",
				term: "obtrullate",
				html: 'a 2-dimensional shape; resembling a trowel blade with the broadest axis above the middle and a length:breadth ratio between 3:2 and 2:1. <i>cf.</i> <a href="#narrowly">narrowly</a>, <a href="#broadly">broadly</a>, <a href="#trullate">trullate</a>',
			},
			{
				id: "obtuse",
				term: "obtuse",
				html: 'blunt or rounded at the apex, the converging edges separated by an angle greater than 90 degrees. <i>cf.</i> <a href="#acute">acute</a>',
			},
			{
				id: "-oid",
				term: "-oid",
				html: "suffix denoting a 3-dimensional shape",
			},
			{
				id: "operculum",
				term: "operculum",
				html: "a lid or cover becoming detached at maturity by abscission, e.g. in <i>Eucalyptus</i>, a cap covering the bud and formed by fusion or cohesion of sepals and/or petals. <i>adj.</i> operculate",
			},
			{
				id: "opposite",
				term: "opposite",
				html: 'describing leaves or other organs which are borne at the same level but on opposite sides of the stem; of floral parts, on the same radius. <i>cf.</i> <a href="#alternate">alternate</a>',
			},
			{ id: "orbicular", term: "orbicular", html: "of circular outline" },
			{
				id: "order",
				term: "order",
				html: "a classificatory rank intermediate between class and family, i.e. a group of families believed to be closely related or sometimes a single family with no apparent close relatives",
			},
			{
				id: "orifice",
				term: "orifice",
				html: "an opening or aperture such as that of a cup shaped receptacle or the summit of a leaf sheath in grasses and sedges",
			},
			{
				id: "ovary",
				term: "ovary",
				html: "the basal portion of a carpel or group of fused carpels, enclosing the ovule(s)",
			},
			{
				id: "ovate",
				term: "ovate",
				html: 'a 2-dimensional shape; resembling a section through the long axis of an egg, attached near the broader end and with a length:breadth ratio between 3:2 and 2:1. <i>cf.</i> <a href="#narrowly">narrowly</a>, <a href="#broadly">broadly</a>',
			},
			{
				id: "ovoid",
				term: "ovoid",
				html: "a 3-dimensional shape; egg shaped; ovate in outline",
			},
			{
				id: "ovule",
				term: "ovule",
				html: "the organ in the ovary which becomes a seed after fertilisation. <i>adj.</i> ovular",
			},
			{
				id: "ovulode",
				term: "ovulode",
				html: 'a sterile reduced ovule borne on the placenta, commonly occurring in <a href="/browse/profile/22879">Myrtaceae</a>',
			},
		],
	},
	{
		letter: "P",
		terms: [
			{
				id: "palate",
				term: "palate",
				html: "a raised appendage on the lower lip of a corolla which partially or completely closes the throat",
			},
			{
				id: "palea",
				term: "palea",
				html: 'the upper of the two bracts of a grass floret, usually enclosing the lodicules, stamens and ovary. <i>pl.</i> paleae. <i>adj.</i> paleal. <i>cf.</i> <a href="#lemma">lemma</a>',
			},
			{
				id: "paleochannel",
				term: "paleochannel",
				html: "paleozoic? Fossilised soils",
			},
			{ id: "pallid", term: "pallid", html: "pale" },
			{
				id: "palmate",
				term: "palmate",
				html: "describing a leaf which is divided into several leaflets which arise from the same point. <i>adj.</i> palmately",
			},
			{
				id: "panduriform",
				term: "panduriform",
				html: "a 2-dimensional shape; fiddle shaped",
			},
			{
				id: "panicle",
				term: "panicle",
				html: "a compound raceme; an indeterminate inflorescence in which the flowers are borne on branches of the main axis or on further branches of these. <i>adj.</i> paniculate",
			},
			{
				id: "papilionaceous",
				term: "papilionaceous",
				html: 'pea-flowered; flowers which are zygomorphic with imbricate petals, one broad upper one, two narrower lateral ones and two narrower lower ones, the latter usually coherent or connate by their margins; the flowers of <a href="/browse/profile/22838">Papilionaceae</a>',
			},
			{
				id: "papilla",
				term: "papilla",
				html: 'a small protuberance on the surface of an organ being an extension of one epidermal cell. <i>pl.</i> papillae. <i>adj.</i> papillose. <i>cf.</i> <a href="#muricate">muricate</a>',
			},
			{
				id: "pappus",
				term: "pappus",
				html: 'a tuft (or ring) of hairs, bristles or scales borne above the ovary and outside the corolla in <a href="/browse/profile/22924">Asteraceae</a> and possibly representing the calyx; often persisting as a tuft of hairs on a fruit. <i>adj.</i> pappose',
			},
			{
				id: "paripinnate",
				term: "paripinnate",
				html: 'pinnate with an even number of leaflets and without a terminal leaflet. A tendril may be terminal on the leaf. <i>cf.</i> <a href="#imparipinnate">imparipinnate</a>',
			},
			{
				id: "-partite",
				term: "-partite",
				html: "divided almost to the base into segments, the number of segments given as a prefix",
			},
			{
				id: "patent",
				term: "patent",
				html: "spreading, diverging from the axis almost at right angles",
			},
			{
				id: "pectinate",
				term: "pectinate",
				html: "pinnatifid with narrow segments set closely like the teeth of a comb",
			},
			{
				id: "pedicel",
				term: "pedicel",
				html: 'the stalk of an individual flower. In a single-flowered inflorescence, may refer to a peduncle, or both peduncle and pedicel when undifferentiated. Also used here for the stalk of a spikelet in <a href="/browse/profile/22751">Poaceae</a>. <i>adj.</i> pedicellate',
			},
			{
				id: "peduncle",
				term: "peduncle",
				html: "the stalk of an inflorescence. <i>adj.</i> pedunculate",
			},
			{
				id: "pellucid",
				term: "pellucid",
				html: "clear, transparent or nearly so",
			},
			{
				id: "peltate",
				term: "peltate",
				html: "attached to the stalk at a point within the margin, i.e. on the lower surface",
			},
			{
				id: "pendulous",
				term: "pendulous",
				html: "drooping; of ovules, attached at the top of the ovary and hanging downwards from an apical placenta",
			},
			{ id: "penniveined", term: "penniveined", html: "pinnately veined" },
			{
				id: "perennial",
				term: "perennial",
				html: 'with a life span extending over more than two growing seasons. <i>cf.</i> <a href="#annual">annual</a>, <a href="#biennial">biennial</a>',
			},
			{
				id: "perfoliate",
				term: "perfoliate",
				html: "with basal lobes united and encircling the stem, commonly referring to a leaf where the stem runs through the leaf base",
			},
			{
				id: "perianth",
				term: "perianth",
				html: 'the outer floral whorl or whorls of a monocotyledonous flower, sometimes divisible into outer and inner perianth segments. Sometimes used by other authors to describe the floral whorl of a dicotyledonous flower when it is uncertain if the whorl is <a href="#calyx">calycine</a> or <a href="#corolla">corolline</a> in origin or used as a collective term for <a href="#calyx">calyx</a> and <a href="#corolla">corolla</a>',
			},
			{
				id: "pericarp",
				term: "pericarp",
				html: 'the wall of a fruit developed from the ovary wall. Composed of the <a href="#exocarp">exocarp</a>, <a href="#mesocarp">mesocarp</a> and <a href="#endocarp">endocarp</a>',
			},
			{
				id: "persistent",
				term: "persistent",
				html: 'remaining attached; not falling off. <i>cf.</i> <a href="#caducous">caducous</a>',
			},
			{
				id: "petal",
				term: "petal",
				html: 'free segment of the corolla. <i>adj.</i> petaline. <i>cf.</i> <a href="#lobe">lobe</a>',
			},
			{ id: "petiolar", term: "petiolar", html: "pertaining to the petiole" },
			{
				id: "petiole",
				term: "petiole",
				html: "the stalk of a leaf. <i>adj.</i> petiolate",
			},
			{
				id: "petiolule",
				term: "petiolule",
				html: "the stalk of a leaflet. <i>adj.</i> petiolulate",
			},
			{
				id: "phylloclade",
				term: "phylloclade",
				html: "a cladode which is green and leaf-like with the true leaves represented by scales",
			},
			{
				id: "phyllode",
				term: "phyllode",
				html: 'a leaf whose blade is much reduced or absent and whose petiole has assumed the functions of the whole leaf. <i>adj.</i> phyllodineous, <i>cf.</i> <a href="#cladode">cladode</a>',
			},
			{
				id: "piliferous",
				term: "piliferous",
				html: "bearing or producing hair, usually referring to an organ with the apex having long, hair-like extensions",
			},
			{
				id: "pilose",
				term: "pilose",
				html: "with slightly stiffened distinct hairs ascending from the surface",
			},
			{
				id: "pindan",
				term: "pindan",
				html: 'vegetation consisting of a lower storey of grasses, a middle storey of dense <i><a href="/browse/profile/21511">Acacia</a></i> thickets and a sparse upper layer of trees up to 15 m high',
			},
			{
				id: "pinna",
				term: "pinna",
				html: "a primary segment of the blade of a compound leaf or frond. <i>pl.</i> pinnae",
			},
			{
				id: "pinnate",
				term: "pinnate",
				html: "with the same arrangement as a feather; divided into pinnae; once-compound",
			},
			{
				id: "pinnatifid",
				term: "pinnatifid",
				html: "lobed approximately halfway to midrib. If divided almost to the midrib, then described as deeply pinnatifid or pinnatisect, <i>q.v.</i>",
			},
			{
				id: "pinnatisect",
				term: "pinnatisect",
				html: "lobed almost to base or midrib",
			},
			{ id: "pinnule", term: "pinnule", html: "a leaflet of a bipinnate leaf" },
			{
				id: "placenta",
				term: "placenta",
				html: "the region within the ovary to which ovules are attached",
			},
			{ id: "plano-", term: "plano-", html: "a prefix meaning level; flat" },
			{ id: "plicate", term: "plicate", html: "folded like a fan" },
			{
				id: "plumose",
				term: "plumose",
				html: "like a feather; with fine hairs arising laterally from a central axis",
			},
			{
				id: "pneumatophore",
				term: "pneumatophore",
				html: "modified root which allows gaseous exchange in mud-dwelling shrubs, e.g. mangroves",
			},
			{
				id: "pod",
				term: "pod",
				html: 'a dry 1-many-seeded dehiscent fruit. Commonly applied to the fruits of <a href="/browse/profile/22837">Caesalpiniaceae</a>, <a href="/browse/profile/22836">Mimosaceae</a> and <a href="/browse/profile/22838">Papilionaceae</a>',
			},
			{
				id: "polygamous",
				term: "polygamous",
				html: "with unisexual and bisexual flowers on the same or on different individuals of the same species",
			},
			{
				id: "polymorphic",
				term: "polymorphic",
				html: "with many morphological variants",
			},
			{
				id: "procumbent",
				term: "procumbent",
				html: 'trailing or spreading along the ground but not rooting at the nodes, referring to stems. <i>cf.</i> <a href="#ascending">ascending</a>, <a href="#decumbent">decumbent</a>, <a href="#erect">erect</a>',
			},
			{ id: "prostrate", term: "prostrate", html: "lying flat on the ground" },
			{
				id: "proximal",
				term: "proximal",
				html: 'end of any structure closest to the point of attachment. <i>cf.</i> <a href="#distal">distal</a>',
			},
			{
				id: "pruinose",
				term: "pruinose",
				html: "with a frosty surface; having a thick, waxy, powdery coating",
			},
			{
				id: "pseudocarp",
				term: "pseudocarp",
				html: "a false fruit, largely made up of a fleshy receptacle",
			},
			{
				id: "pteridophyte",
				term: "pteridophyte",
				html: "a vascular plant which reproduces by spores; the ferns and fern allies",
			},
			{
				id: "puberulent",
				term: "puberulent, puberulous",
				html: "covered with very short fine straight erect hairs",
			},
			{
				id: "pubescent",
				term: "pubescent",
				html: "covered with short, soft hairs",
			},
			{
				id: "pulvinus",
				term: "pulvinus",
				html: "an enlargement below the base of a leaf or leaflet in which changes of turgidity enable the leaf or leaflets to droop or fold. Also a glandular swelling in the axils of the inflorescence axis and primary branches of some grasses. <i>adj.</i> pulvinate",
			},
			{
				id: "punctate",
				term: "punctate",
				html: 'marked with dots, e.g. the clear-coloured oil glands of a leaf of <a href="/browse/profile/22845">Rutaceae</a> and <a href="/browse/profile/22879">Myrtaceae</a>',
			},
			{
				id: "punctulate",
				term: "punctulate",
				html: "marked with minute dots; a diminutive of punctate",
			},
			{
				id: "pungent",
				term: "pungent",
				html: "ending in a rigid, sharp point",
			},
			{
				id: "pyrene",
				term: "pyrene",
				html: 'the "stone" or "pit" of a drupe, consisting of the hardened endocarp and seed',
			},
			{
				id: "pyriform",
				term: "pyriform",
				html: 'a 3-dimensional shape; resembling a pear, attached at the broader end. <i>cf.</i> <a href="#obpyriform">obpyriform</a>',
			},
		],
	},
	{
		letter: "Q",
		terms: [
			{
				id: "quartzite",
				term: "quartzite",
				html: "an extremely compact, granular rock, consisting essentially of quartz",
			},
		],
	},
	{
		letter: "R",
		terms: [
			{
				id: "raceme",
				term: "raceme",
				html: "an indeterminate inflorescence with a simple, elongated axis and pedicellate flowers. <i>adj.</i> racemose",
			},
			{
				id: "rachilla",
				term: "rachilla",
				html: "the main axis of a grass spikelet",
			},
			{
				id: "rachis",
				term: "rachis",
				html: "the main axis of the spike or other inflorescence of grasses; the axis of a pinna in a bipinnate leaf",
			},
			{
				id: "radiate",
				term: "radiate",
				html: 'arranged around a common centre; used here especially to describe an inflorescence of <a href="/browse/profile/22924">Asteraceae</a> with marginal, female or neuter, ligulate ray-florets and central, perfect or functionally male, tubular, disc florets. <i>cf.</i> <a href="#disciform">disciform</a>, <a href="#discoid">discoid</a>',
			},
			{
				id: "ray",
				term: "ray",
				html: 'the marginal portion of the inflorescence of <a href="/browse/profile/22924">Asteraceae</a> and <a href="/browse/profile/22884">Apiaceae</a> when distinct from the disc. Also, the axis or branches of a compound umbel in some <a href="/browse/profile/22884">Apiaceae</a>, <a href="/browse/profile/22752">Cyperaceae</a> and <a href="/browse/profile/22884">Apiaceae</a>, <a href="/browse/profile/22797">Loranthaceae</a>',
			},
			{
				id: "receptacle",
				term: "receptacle",
				html: 'the region at the end of a pedicel or on an axis which bears one or more flowers. In the <a href="/browse/profile/22924">Asteraceae</a> the receptacle may be quite large. <i>adj.</i> receptacular',
			},
			{ id: "recurved", term: "recurved", html: "curved outward or downward" },
			{ id: "reflexed", term: "reflexed", html: "bent or turned downward" },
			{
				id: "reniform",
				term: "reniform",
				html: "a 2-dimensional shape; kidney shaped in outline",
			},
			{
				id: "resinous",
				term: "resinous",
				html: "producing resin; often sticky",
			},
			{
				id: "resupinate",
				term: "resupinate",
				html: "twisted through 180 degrees",
			},
			{
				id: "reticulate",
				term: "reticulate",
				html: "forming a network or reticulum",
			},
			{
				id: "retrorse",
				term: "retrorse",
				html: 'bent or directed downwards or backwards. <i>cf.</i> <a href="#antrorse">antrorse</a>',
			},
			{
				id: "retuse",
				term: "retuse",
				html: 'with a very blunt and slightly notched apex. <i>cf.</i> <a href="#emarginate">emarginate</a>',
			},
			{
				id: "revolute",
				term: "revolute",
				html: "with the margins inrolled on the lower (abaxial) surface",
			},
			{
				id: "rhizome",
				term: "rhizome",
				html: "a creeping stem, usually below ground, consisting of a series of nodes and internodes with adventitious roots. <i>adj.</i> rhizomatous",
			},
			{
				id: "rhizophore",
				term: "rhizophore",
				html: "a stilt-like extension of the stem which branches into roots on contact with the substrate",
			},
			{
				id: "rhombic",
				term: "rhombic",
				html: 'a 2-dimensional shape; diamond shaped in outline with the broadest axis in the middle and with a length:breadth ratio between 3:2 and 2:1. <i>cf.</i> <a href="#quadrate-rhombic">quadrate-rhombic</a>, <a href="#narrowly">narrowly</a>',
			},
			{
				id: "rib",
				term: "rib",
				html: "a distinct vein or linear marking, often raised as a linear ridge",
			},
			{
				id: "rosette",
				term: "rosette",
				html: "a tuft of leaves or other organs resembling the arrangement of petals in a rose, ranging in form from a hemispherical tuft to a flat whorl. <i>adj.</i> rosetted, rosulate",
			},
			{
				id: "rostrate",
				term: "rostrate",
				html: "beaked; the apex narrowed into a slender, usually obtuse point",
			},
			{ id: "rostrum", term: "rostrum", html: "a beak-like extension" },
			{
				id: "rotate",
				term: "rotate",
				html: 'wheel shaped; applied to a corolla with a very short tube and a broad upper part which is flared at right angles to the tube. <i>cf.</i> <a href="#salverform">salverform</a>',
			},
			{ id: "rugose", term: "rugose", html: "deeply wrinkled" },
			{
				id: "rugulose",
				term: "rugulose",
				html: "finely wrinkled; a diminutive of rugose",
			},
		],
	},
	{
		letter: "S",
		terms: [
			{ id: "saccate", term: "saccate", html: "pouched" },
			{
				id: "sagittate",
				term: "sagittate",
				html: "arrow shaped, with a pair of large, acute or rounded, usually overlapping lobes",
			},
			{
				id: "samara",
				term: "samara",
				html: "an indehiscent, winged, dry fruit",
			},
			{ id: "scabrous", term: "scabrous", html: "rough to the touch" },
			{ id: "scandent", term: "scandent", html: "climbing" },
			{
				id: "scape",
				term: "scape",
				html: "the stem-like flowering stalk of a plant with radical leaves. <i>adj.</i> scapose",
			},
			{ id: "scapigerous", term: "scapigerous", html: "with a scape" },
			{ id: "scarious", term: "scarious", html: "dry and membranous" },
			{
				id: "schist",
				term: "schist",
				html: "a crystalline rock whose component minerals are arranged in a more or less parallel manner",
			},
			{
				id: "schistose",
				term: "schistose",
				html: "laminated; having a formation resembling a schist",
			},
			{
				id: "schizocarp",
				term: "schizocarp",
				html: "a usually dry fruit which splits longitudinally into indehiscent or tardily dehiscent parts (mericarps or cocci)",
			},
			{
				id: "sedge",
				term: "sedge",
				html: 'a plant of the family <a href="/browse/profile/22884">Apiaceae</a>, <a href="/browse/profile/22752">Cyperaceae</a>',
			},
			{
				id: "segment",
				term: "segment",
				html: 'a free or almost free part or subdivision of an organ. Calyx and corolla segments are called sepals and petals respectively. In the case of undifferentiated dicotyledonous flowers, the segments are called floral segments. <i>cf.</i> <a href="#lobe">lobe</a>',
			},
			{
				id: "sepal",
				term: "sepal",
				html: "free segment of the calyx. <i>adj.</i> sepaline",
			},
			{
				id: "septum",
				term: "septum",
				html: "a partition or cross wall. A term for the sterile structure separating the seeds in a mature fruit of Banksia. <i>pl.</i> septa. <i>adj.</i> septate",
			},
			{
				id: "sericeous",
				term: "sericeous",
				html: "silky; covered with close-pressed, fine, straight silky hairs",
			},
			{
				id: "serrate",
				term: "serrate",
				html: "toothed so as to resemble a saw; with regular, asymmetric teeth pointing forward",
			},
			{ id: "sessile", term: "sessile", html: "without a stalk" },
			{
				id: "seta",
				term: "seta",
				html: "a bristle or stiff hair. <i>pl.</i> setae. <i>adj.</i> setose, setaceous",
			},
			{ id: "setiform", term: "setiform", html: "bristle shaped" },
			{
				id: "setulose",
				term: "setulose",
				html: "with minute bristles; a diminutive of setose",
			},
			{
				id: "sheathing",
				term: "sheathing",
				html: "clasping or enveloping the stem",
			},
			{
				id: "shrub",
				term: "shrub",
				html: 'a woody plant usually less than 5 m high and many-branched without a distinct main stem except at ground level. <i>cf.</i> <a href="#undershrub">undershrub</a>',
			},
			{
				id: "silicula",
				term: "silicula",
				html: 'a broad, dry, usually dehiscent fruit derived from two or more carpels which usually dehisce along two sutures and which has a persistent partition after dehiscence. <i>cf.</i> <a href="#siliqua">siliqua</a>',
			},
			{
				id: "siliqua",
				term: "siliqua",
				html: "a silicula which is at least twice as long as broad",
			},
			{
				id: "simple",
				term: "simple",
				html: 'not divided, e.g. applied to a leaf not divided into leaflets. <i>cf.</i> <a href="#compound">compound</a>',
			},
			{
				id: "sinuate",
				term: "sinuate",
				html: 'with deep wave-like indentations in a horizontal plane along the margin. <i>cf.</i> <a href="#repand">repand</a>',
			},
			{ id: "skeletal", term: "skeletal (soils)", html: "composed of" },
			{
				id: "solitary",
				term: "solitary",
				html: "usually used to describe flowers which are borne singly, and not grouped into an inflorescence",
			},
			{
				id: "sorus",
				term: "sorus",
				html: "a discrete aggregate of sporangia in ferns. <i>pl.</i> sori",
			},
			{
				id: "spadix",
				term: "spadix",
				html: "a spike-like inflorescence with an unbranched, usually thickened axis and small embedded flowers, the whole structure often surrounded by a spathe. <i>pl.</i> spadices",
			},
			{
				id: "spathe",
				term: "spathe",
				html: "a large bract ensheathing an inflorescence or its peduncle. <i>adj.</i> spathaceous",
			},
			{ id: "spatheate", term: "spatheate", html: "like or with a spathe" },
			{
				id: "spathulate",
				term: "spathulate",
				html: "spoon shaped; broad at the tip and narrowed towards the base",
			},
			{ id: "spiculate", term: "spiculate", html: "spikelet-bearing" },
			{
				id: "spike",
				term: "spike",
				html: "an unbranched inflorescence of sessile flowers or spikelets. <i>adj.</i> spicate, spiciform",
			},
			{
				id: "spikelet",
				term: "spikelet",
				html: 'the grass flowerhead, generally composed of 2 glumes and one or more florets. Also used for the small spike-like inflorescence or inflorescence units commonly found in <a href="/browse/profile/22884">Apiaceae</a>, <a href="/browse/profile/22752">Cyperaceae</a> and <a href="/browse/profile/22757">Restionaceae</a>',
			},
			{
				id: "spine",
				term: "spine",
				html: "a stiff, sharp, pointed structure, formed by modification of a plant organ. <i>adj.</i> spinose",
			},
			{
				id: "spinescent",
				term: "spinescent",
				html: "ending in a spine; modified to form a spine",
			},
			{
				id: "spinulose",
				term: "spinulose",
				html: "with small spines over the surface",
			},
			{
				id: "sporangium",
				term: "sporangium",
				html: "a spore bearing structure used here particularly for ferns, fern allies and gymnosperms. <i>pl.</i> sporangia. <i>adj.</i> sporangial",
			},
			{
				id: "sporocarp",
				term: "sporocarp",
				html: "a stalked fruit case, formed from modified sporophylls, containing sporangia or spores, e.g. in Marsilea",
			},
			{
				id: "sporophyll",
				term: "sporophyll",
				html: "a leaf or bract which bears or subtends sporangia in the fern allies, ferns and gymnosperms",
			},
			{
				id: "spur",
				term: "spur",
				html: "a pouch-like short to slender, usually hollow extension of some part, usually of a flower",
			},
			{
				id: "squarrose",
				term: "squarrose",
				html: "with spreading rigid processes, e.g. the tips of bracts or leaves",
			},
			{
				id: "stamen",
				term: "stamen",
				html: "one of the male organs of a flower, consisting typically of a stalk (filament) and a pollen-bearing portion (anther). <i>adj.</i> staminal, staminate",
			},
			{
				id: "staminode",
				term: "staminode",
				html: "a stamen without pollen; often lacking an anther, often reduced in size, sometimes elaborated in structure. <i>adj.</i> staminodial",
			},
			{
				id: "standard",
				term: "standard",
				html: 'the usually adaxial petal in the flower of <a href="/browse/profile/22838">Papilionaceae</a>. <i>cf.</i> <a href="#keel">keel</a>, <a href="#wing">wing</a>',
			},
			{
				id: "stellate",
				term: "stellate",
				html: "star shaped, usually referring to hairs with radiating branches",
			},
			{
				id: "stem",
				term: "stem",
				html: "the main axis or a branch of the main axial system of a plant, developed from the plumule of the embryo and typically bearing leaves",
			},
			{
				id: "sterile",
				term: "sterile",
				html: 'lacking any functional sexual parts which are capable of fertilisation and seed production. <i>cf.</i> <a href="#fertile">fertile</a>',
			},
			{
				id: "stigma",
				term: "stigma",
				html: "the usually papillate or glandular part of the style which receives the pollen. <i>adj.</i> stigmatic",
			},
			{
				id: "stilt_root",
				term: "stilt root",
				html: "a supporting root arising from the stem some distance above the ground as in some mangroves, sometimes also known as a prop root",
			},
			{
				id: "stipe",
				term: "stipe",
				html: "a stalk or support such as the petiole of a frond or the stalk of an ovary or fruit",
			},
			{
				id: "stipel",
				term: "stipel",
				html: "stipule-like appendage at the base of a leaflet (in unifoliolate leaves, inserted on the petiole, not on the stem). <i>pl.</i> stipellae. <i>adj.</i> stipellate",
			},
			{
				id: "stipitate",
				term: "stipitate",
				html: 'having a stalk or stipe, usually of an ovary or fruit. <i>cf.</i> <a href="#sessile">sessile</a>',
			},
			{
				id: "stipule",
				term: "stipule",
				html: 'one of a pair of leaf-like, scale-like or bristle-like structures inserted at the base or on the petiole of a leaf or phyllode. <i>adj.</i> stipulate, <i>cf.</i> <a href="#exstipulate">exstipulate</a>',
			},
			{
				id: "stolon",
				term: "stolon",
				html: "the creeping stem of a rosetted or tufted plant, giving rise to another plant at its tip, or in Drosera a vertical underground stem connecting the tuber with the above ground parts and bearing adventitious roots. <i>adj.</i> stoloniferous",
			},
			{
				id: "striae",
				term: "striae",
				html: "parallel longitudinal lines or ridges. <i>adj.</i> striate",
			},
			{
				id: "strobilus",
				term: "strobilus",
				html: "a cone-like structure formed from sporophylls or sporangiophores. <i>pl.</i> strobili",
			},
			{
				id: "style",
				term: "style",
				html: "the usually narrowed, elongated part of a carpel or group of fused carpels, between the ovary and stigma",
			},
			{
				id: "sub-",
				term: "sub-",
				html: "a prefix meaning nearly or almost, as in subcapitate or subequal",
			},
			{
				id: "subspecies",
				term: "subspecies",
				html: "taxon differing in minor morphological characters such as size or shape of parts, and either partially or completely isolated by means of geographic, ecologic or other barriers",
			},
			{ id: "substrate", term: "substrate", html: "underlying rock" },
			{
				id: "subulate",
				term: "subulate",
				html: "narrow and tapering gradually to a fine point",
			},
			{
				id: "succulent",
				term: "succulent",
				html: "fleshy, juicy, soft in texture and usually thickened",
			},
			{ id: "sulcate", term: "sulcate", html: "grooved; furrowed" },
			{
				id: "superior",
				term: "superior",
				html: 'a flower in which the ovary is free and mostly above the level of insertion of the sepals, petals and stamens. <i>cf.</i> <a href="#inferior">inferior</a>',
			},
			{
				id: "suture",
				term: "suture",
				html: "a line, mark or groove marking a natural division or union of parts of an organ",
			},
			{
				id: "swollen",
				term: "swollen",
				html: 'enlarged and solid. <i>cf.</i> <a href="#inflated">inflated</a>',
			},
			{ id: "sympetalous", term: "sympetalous", html: "having united petals" },
			{
				id: "synangium",
				term: "synangium",
				html: "an organ composed of united sporangia, divided internally into cells, each containing spores. <i>pl.</i> synangia",
			},
			{
				id: "syncarp",
				term: "syncarp",
				html: "an ovary of two or more united carpels with a single style. <i>adj.</i> syncarpous",
			},
		],
	},
	{
		letter: "T",
		terms: [
			{
				id: "taxon",
				term: "taxon",
				html: "a classificatory group of any rank, e.g. a family, genus, species or any infraspecific category. <i>pl.</i> taxa",
			},
			{
				id: "tendril",
				term: "tendril",
				html: "a slender organ formed from a modified stem, leaf or leaflet which, by coiling around objects, supports a climbing plant",
			},
			{
				id: "tepal",
				term: "tepal",
				html: "a segment of the perianth, which is not differentiated into calyx and corolla; a sepal or petal",
			},
			{ id: "terete", term: "terete", html: "circular in cross-section" },
			{ id: "terminal", term: "terminal", html: "at the apex or distal end" },
			{ id: "ternate", term: "ternate", html: "in threes" },
			{
				id: "terrestrial",
				term: "terrestrial",
				html: "growing on ground; not aquatic",
			},
			{
				id: "tessellate",
				term: "tessellate",
				html: "with colours or shades arranged in small squares so as to give a chequered appearance",
			},
			{ id: "testa", term: "testa", html: "a seed coat" },
			{
				id: "tomentose",
				term: "tomentose",
				html: "covered with not very long cottony hairs, more or less felted together, shorter and less dense than lanate",
			},
			{
				id: "transverse",
				term: "transverse",
				html: "broader than long; applied to 2 or 3-dimensional shapes, e.g. elliptic and oblong or ellipsoid and obovoid which have a length:breadth ratio of less than 5:6",
			},
			{
				id: "trapeziform",
				term: "trapeziform",
				html: "a plane, asymmetric shape with four straight sides of unequal length",
			},
			{
				id: "tree",
				term: "tree",
				html: "a woody plant usually over 5 m high and with an unbranched lower axis",
			},
			{
				id: "triad",
				term: "triad",
				html: 'a group of three; used to describe the 3-flowered umbels found in some <a href="/browse/profile/22797">Loranthaceae</a>',
			},
			{
				id: "triangular",
				term: "triangular",
				html: 'a 2-dimensional shape; 3-angled and 3-sided with a length:breadth ratio between 3:2 and 2:1. <i>cf.</i> <a href="#narrowly">narrowly</a>, <a href="#broadly">broadly</a>, <a href="#deltate">deltate</a>',
			},
			{
				id: "tribe",
				term: "tribe",
				html: "a category intermediate in rank between subfamily and genus",
			},
			{
				id: "trichotomous",
				term: "trichotomous",
				html: "divided almost equally into three parts",
			},
			{ id: "tridentate", term: "tridentate", html: "three toothed" },
			{ id: "trifoliate", term: "trifoliate", html: "having three leaves" },
			{
				id: "trifoliolate",
				term: "trifoliolate",
				html: "a leaf having three leaflets",
			},
			{
				id: "trifurcate",
				term: "trifurcate",
				html: "with 3 terminal, long lobes",
			},
			{
				id: "trigonous",
				term: "trigonous",
				html: "obtusely 3-angled; triangular in cross-section with plane faces",
			},
			{
				id: "tripinnate",
				term: "tripinnate",
				html: "pinnately compound three times, with pinnate pinnules",
			},
			{
				id: "triquetrous",
				term: "triquetrous",
				html: "acutely 3-angled; triangular in cross-section with concave faces and each corner projected outwards so that the organ has three distinct longitudinal ridges",
			},
			{
				id: "trullate",
				term: "trullate",
				html: 'a 2-dimensional shape; resembling a trowel blade, i.e. with 4 straight sides with the axis broadest below the middle and a length:breadth ratio between 3:2 and 2:1. <i>cf.</i> <a href="#narrowly">narrowly</a>, <a href="#broadly">broadly</a>, <a href="#obtrullate">obtrullate</a>',
			},
			{
				id: "truncate",
				term: "truncate",
				html: "with an abruptly transverse end as if cut off",
			},
			{
				id: "tuber",
				term: "tuber",
				html: 'a stem, usually underground, enlarged as a storage organ and with minute scale-like leaves and buds or "eyes". Some monocotyledons e.g. Thysanotus develop thickened roots called tuberous roots. <i>adj.</i> tuberous',
			},
			{
				id: "tubercle",
				term: "tubercle",
				html: "a wart-like protuberance. <i>adj.</i> tuberculate",
			},
			{
				id: "tuft",
				term: "tuft",
				html: "a densely packed cluster arising from an axis. <i>adj.</i> tufted",
			},
			{
				id: "turbinate",
				term: "turbinate",
				html: "top shaped; inversely conic",
			},
			{ id: "turgid", term: "turgid", html: "swollen" },
			{
				id: "typical_variant",
				term: "typical variant",
				html: "the variant of a species to which belongs the type specimen of that species",
			},
		],
	},
	{
		letter: "U",
		terms: [
			{
				id: "umbel",
				term: "umbel",
				html: "an inflorescence in which the pedicels originate from one point on top of the peduncle and are usually of equal length. <i>adj.</i> umbellate",
			},
			{ id: "uncinate", term: "uncinate", html: "hooked at the apex" },
			{
				id: "undershrub",
				term: "undershrub",
				html: 'subshrub; a small, usually sparsely branched woody shrub less than 1 m high. <i>cf.</i> <a href="#shrub">shrub</a>',
			},
			{
				id: "undulate",
				term: "undulate",
				html: 'with an edge or edges wavy in a vertical plane; may vary from weakly to strongly undulate or crisped. <i>cf.</i> <a href="#crisped">crisped</a>',
			},
			{
				id: "unifoliolate",
				term: "unifoliolate",
				html: "a compound leaf which has been reduced to a single, usually terminal leaflet",
			},
			{
				id: "uniform",
				term: "uniform",
				html: 'with one form, e.g. having stamens of a similar length or having one kind of leaf. <i>cf.</i> <a href="#dimorphic">dimorphic</a>',
			},
			{
				id: "uniseriate",
				term: "uniseriate",
				html: "arranged in one line or at one level",
			},
			{
				id: "unisexual",
				term: "unisexual",
				html: 'with one sex only, either bearing the anthers with pollen, or an ovary with ovules, referring to a flower, inflorescence or individual plant. <i>cf.</i> <a href="#bisexual">bisexual</a>',
			},
			{ id: "urceolate", term: "urceolate", html: "urn shaped" },
		],
	},
	{
		letter: "V",
		terms: [
			{
				id: "valvate",
				term: "valvate",
				html: 'meeting without overlapping, usually referring to sepals or petals in bud. <i>cf.</i> <a href="#imbricate">imbricate</a>',
			},
			{
				id: "valve",
				term: "valve",
				html: "one of the parts produced by the splitting of a capsule when ripe or a part of the specialised opening of a capsular fruit",
			},
			{
				id: "variant",
				term: "variant",
				html: "any definable individual or group of individuals which may or may not be regarded as representing a formal taxon after scrutiny",
			},
			{
				id: "variegate",
				term: "variegate",
				html: "diverse in colour or marked with irregular patches of different colours",
			},
			{
				id: "variety",
				term: "variety",
				html: "a classificatory rank below that of subspecies",
			},
			{ id: "vein", term: "vein", html: "a strand of vascular tissue" },
			{
				id: "velum",
				term: "velum",
				html: "a flap of tissue covering the sporangium in Isoetes",
			},
			{
				id: "velutinous",
				term: "velutinous",
				html: 'covered with a close silky coating of short fine hairs which are erect and of even length. <i>cf.</i> <a href="#sericeous">sericeous</a>',
			},
			{
				id: "venation",
				term: "venation",
				html: "the arrangement of veins in a leaf",
			},
			{
				id: "vernation",
				term: "vernation",
				html: "the arrangement of young leaves or fronds in a bud or at a stem apex, e.g. erect or circinnate, <i>q.v.</i>",
			},
			{ id: "verrucose", term: "verrucose", html: "warty" },
			{
				id: "verticillate",
				term: "verticillate",
				html: "whorled; arranged in one or more whorls",
			},
			{
				id: "vesicle",
				term: "vesicle",
				html: "a small bladdery sac or cavity filled with air or fluid. <i>adj.</i> vesicular",
			},
			{
				id: "vestigial",
				term: "vestigial",
				html: "the remaining trace or remnant of an organ which was probably fully developed in some evolutionary predecessor",
			},
			{
				id: "vestiture",
				term: "vestiture",
				html: 'covering; the type of hairiness, scaliness or other covering commonly found on the external parts of plants. <i>cf.</i> <a href="#indumentum">indumentum</a>',
			},
			{
				id: "villous",
				term: "villous",
				html: "with long, soft hairs sometimes lying on the surface, finer than in pilose",
			},
			{
				id: "virgate",
				term: "virgate",
				html: "with a broom-like habit, more or less densely branched with stiff, more or less erect branches, leaves usually small",
			},
			{
				id: "viscid",
				term: "viscid",
				html: "sticky on the surface; coated with a thick, syrup-like secretion",
			},
			{
				id: "viviparous",
				term: "viviparous",
				html: "having the seeds germinate on the parent plant or, in the case of ferns, having new plants develop on the fronds",
			},
		],
	},
	{
		letter: "W",
		terms: [
			{
				id: "whorl",
				term: "whorl",
				html: "a ring-like arrangement of similar parts arising from a common point or node",
			},
			{
				id: "wing",
				term: "wing",
				html: 'any flat, often membranous expansion or flange, e.g. on a seed, stem or one of the two lateral petals of a papilionaceous flower or one of the petal-like sepals of <a href="/browse/profile/22850">Polygalaceae</a>. <i>cf.</i> <a href="#keel">keel</a>, <a href="#standard">standard</a>',
			},
		],
	},
	{
		letter: "X",
		terms: [
			{
				id: "xerophyte",
				term: "xerophyte",
				html: "a plant which naturally grows in dry regions and is often structurally modified to withstand dry conditions",
			},
		],
	},
	{
		letter: "Z",
		terms: [
			{
				id: "zygomorphic",
				term: "zygomorphic",
				html: 'having only one plane of symmetry, usually the vertical plane, referring to a flower, calyx or corolla. <i>cf.</i> <a href="#actinomorphic">actinomorphic</a>.',
			},
		],
	},
];
