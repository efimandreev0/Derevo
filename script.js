// === ДАННЫЕ ===
const familyData = {
    "generations": [
		{
			"level": 5,
			"people": [
                { "id": "IvanBugaev", "name": "Бугаев Иван", "gender": "male" },
                { "id": "IvanXXX", "name": "Иван ???", "gender": "male" },
				
                { "id": "AndreyXXX", "name": "Андрей ???", "gender": "male" },
			]
		},
		{
            "level": 4, 
            "people": [
                { "id": "MuhinGrigoriy", "name": "Мухин Григорий", "gender": "male"},
				
                { "id": "VasiliyFilich", "name": "Филичьев Василий", "gender": "male"},
				
                { "id": "GrigoriyXXX", "name": "Григорий ???", "gender": "male"},
				
                { "id": "MariyaBugaeva", "name": "Бугаева Мария Ивановна", "gender": "female", "spouse": "ProhorBugaev", "parents": ["IvanXXX"] },
                { "id": "ProhorBugaev", "name": "Бугаев Прохор Иванович", "gender": "male", "spouse": "MariyaBugaeva", "parents": ["IvanBugaev"] },
				
                { "id": "MinayShevch", "name": "Шевчувянец Минай", "gender": "male" },
				
                { "id": "VasilisaZaliv", "name": "Заливахина Василиса Андреевна", "gender": "female", "spouse": "MariyaBugaeva", "parents": ["AndreyXXX"], "spouse": "MinayZaliv" },
                { "id": "MinayZaliv", "name": "Заливахин Минай", "gender": "male", "spouse": "VasilisaZaliv"},
				
                { "id": "SkvorcDmitriy", "name": "Скворцов Дмитрий", "gender": "male"},
				
			]
        },
        {
            "level": 3, 
            "people": [
                { "id": "AlexeyZaliv", "name": "Заливахин Алексей Минаевич", "gender": "male", "parents": ["VasilisaZaliv", "MinayZaliv"]},
			
                { "id": "XXXSednev", "name": "Седнев ???", "gender": "male", "spouse": "ValentinaSedneva"},
                { "id": "ValentinaSedneva", "name": "Седнева Валентина Минаевна", "gender": "female", "spouse": "XXXSednev", "parents": ["VasilisaZaliv", "MinayZaliv"]},
				
			
                { "id": "ValentinaMuhina", "name": "Мухина Валентина Григорьевна", "gender": "female", "spouse": "VladimirFatkin", "parents": ["", "MuhinGrigoriy"], "description": "Бабушка по маминой линии." },
                { "id": "VladimirFatkin", "name": "Фатькин Владимир", "gender": "male", "spouse": "ValentinaMuhina", "description": "Дедушка по маминой линии." },
				
				{ "id": "MariyaKokonova", "name": "Коконова Мария", "gender": "female", "spouse": "XXXKokonov", "parents": ["MariyaBugaeva", "ProhorBugaev"] },
				{ "id": "XXXKokonov", "name": "Коконов ????", "gender": "male", "spouse": "MariyaKokonova"},
				
				{ "id": "VladBikov", "name": "Быков Владимир", "gender": "male", "spouse": "ZinaidaBikova"},
				{ "id": "ZinaidaBikova", "name": "Быкова Зинаида Прохоровна", "gender": "female", "spouse": "VladBikov", "parents": ["MariyaBugaeva", "ProhorBugaev"] },
				
				{ "id": "EvgeniyaZaliv", "name": "Заливахина Евгения Прохоровна", "gender": "female", "spouse": "MihailZaliv", "description": "Бабушка по маминой линии.", "parents": ["MariyaBugaeva", "ProhorBugaev"] },
                { "id": "MihailZaliv", "name": "Заливахин Михаил Минаевич", "gender": "male", "spouse": "EvgeniyaZaliv", "description": "Дедушка по маминой линии.", "parents": ["VasilisaZaliv", "MinayZaliv"] },
				
                { "id": "MihailShevch", "name": "Шевчувянец Михаил Минаевич", "gender": "male", "parents": ["MinayShevch"] },
				
                { "id": "AnatolFilich", "name": "Филичьев Анатолий Васильевич", "gender": "male", "parents": ["VasiliyFilich"], "spouse": "NinaFilich" },
                { "id": "NinaFilich", "name": "Филичьева Нина Григорьевна", "gender": "male", "parents": ["GrigoriyXXX"], "spouse": "AnatolFilich" },
				
                { "id": "AnatoliyKoptevNikDad", "name": "Коптев Анатолий", "gender": "male"},
				
                { "id": "SkvorcAlexander", "name": "Скворцов Александр Дмитриевич", "gender": "male", "parents": ["SkvorcDmitriy"]},
			]
        },
        {
            "level": 2, 
            "people": [
				{ "id": "YuriyShevch", "name": "Шевчувянец Юрий Михайлович", "gender": "male", "parents": ["MihailShevch"]},
			
                { "id": "MarinaZaliv", "name": "Заливахина Марина Алексеевна", "gender": "male", "parents": ["AlexeyZaliv"]},
			
                { "id": "IrinaSedn", "name": "Ирина Седнева", "gender": "female", "parents": ["ValentinaSedneva", "XXXSednev"]},
			
                { "id": "NatalyaKokon", "name": "Наталья Коконова", "gender": "female", "parents": ["MariyaKokonova", "XXXKokonov"]},
                { "id": "VitaliyKokon", "name": "Виталий Коконов", "gender": "male", "parents": ["MariyaKokonova", "XXXKokonov"]},
			
                { "id": "ElenaBikova", "name": "Быкова Елена", "gender": "female", "parents": ["ZinaidaBikova", "VladBikov"]},
			
                { "id": "AlexanderKolcov", "name": "Кольцов Александр", "gender": "male", "spouse": "TatyanaKolcova"},
                { "id": "TatyanaKolcova", "name": "Кольцова Татьяна", "gender": "female", "spouse": "AlexanderKolcov", "parents": ["NinaFilich", "AnatolFilich"]},
                { "id": "OlegShevch", "name": "Шевчувянец Олег Михайлович", "gender": "male", "spouse": "TatyanaKolcova", "parents": ["MihailShevch"],"divorced": true },
                
				{ "id": "KoptevaNina", "name": "Коптева Нина Михайловна", "gender": "female", "parents": ["EvgeniyaZaliv", "MihailZaliv"], "spouse": "KoptevaNikolay" },
                { "id": "KoptevaNikolay", "name": "Коптев Николай Анатольевич", "gender": "male", "spouse": "KoptevaNina", "parents": ["AnatoliyKoptevNikDad"] },
                
                { "id": "LudmilaFatkina", "name": "Фатькина Людмила", "gender": "female", "parents": ["ValentinaMuhina", "VladimirFatkin"], "spouse": "AlexanderFatkin" },
                { "id": "AlexanderFatkin", "name": "Фатькин Александр Владимирович", "gender": "male", "parents": ["ValentinaMuhina", "VladimirFatkin"], "spouse": "LudmilaFatkina" },
				
                { "id": "VladimirFatkinSon", "name": "Фатькин Владимир", "gender": "male", "parents": ["ValentinaMuhina", "VladimirFatkin"]},
				
                { "id": "Raya", "name": "Скворцова Ираида Владимировна", "gender": "female", "parents": ["ValentinaMuhina", "VladimirFatkin"], "spouse": "EvgeniySkvor" },
                { "id": "EvgeniySkvor", "name": "Скворцов Евгений Александрович", "gender": "male", "spouse": "Raya", "parents": ["SkvorcAlexander"] },
                
                { "id": "MariyaFatkina", "name": "Фатькина Мария Владимировна", "gender": "female", "parents": ["ValentinaMuhina", "VladimirFatkin"], "spouse": "ViktorAndreev" },
                { "id": "ViktorAndreev", "name": "Андреев Виктор", "gender": "male", "spouse": "MariyaFatkina", "divorced": true }
            ]
        },
        {
            "level": 1,
            "people": [
				
                { "id": "IvanShevch", "name": "Шевчувянец Иван Юрьевич", "gender": "male", "parents": ["YuriyShevch"]},
                { "id": "YuliaShevch", "name": "Шевчувянец Юлия Юрьевна", "gender": "female", "parents": ["YuriyShevch"]},
                
				{ "id": "AlexanderSokolov", "name": "Соколов Александр", "gender": "male", "parents": ["MariyaFatkina"]},
			
                { "id": "KoptevAnatoliy", "name": "Коптев Анатолий Николаевич", "gender": "male", "parents": ["KoptevaNina", "KoptevaNikolay"]},
				
                { "id": "XXX_Alex_Grandpa", "name": "???", "gender": "female", "parents": ["MarinaZaliv"]},
				
                { "id": "DaryaXXX", "name": "Дарья ???", "gender": "female", "parents": ["IrinaSedn"]},
				
                { "id": "IrinaXXX", "name": "Алексей ???", "gender": "female", "parents": ["NatalyaKokon"]},
                { "id": "AlexeyXXX", "name": "Ирина ???", "gender": "male", "parents": ["NatalyaKokon"]},
				
			
                { "id": "FatkinMaxDad", "name": "Фатькин Максим", "gender": "male", "parents": ["LudmilaFatkina", "AlexanderFatkin"], "spouse": "FatkinaEvgen"},
                { "id": "FatkinaEvgen", "name": "Фатькина Евгения", "gender": "female", "spouse": "FatkinMaxDad"},
				
				
                { "id": "OlesyaShevch", "name": "Шевчувянец Олеся", "gender": "female", "parents": ["TatyanaKolcova", "OlegShevch"], "spouse": "FedotovSergey" },
                { "id": "FedotovSergey", "name": "Федотов Сергей", "gender": "male", "spouse": "OlesyaShevch" },
                
				{ "id": "ViktoriyaShevch", "name": "Шевчувянец Виктория", "gender": "female", "parents": ["TatyanaKolcova", "OlegShevch"], "spouse": "NikolaySkvorcov", "divorced": true },
                { "id": "NikolaySkvorcov", "name": "Скворцов Николай", "gender": "male", "parents": ["Raya", "EvgeniySkvor"], "spouse": "ViktoriyaShevch", "divorced": true },
                
                { "id": "OlegVasilyev", "name": "Васильев Олег", "gender": "male", "spouse": "LyubovKopteva", "divorced": true },
                { "id": "LyubovKopteva", "name": "Кузьмина Любовь", "gender": "female", "parents": ["KoptevaNina", "KoptevaNikolay"], "spouse": "DmitriyKuzmin" },
                { "id": "EvgeniyVeselov", "name": "Веселов Евгений", "gender": "male", "spouse": "LyubovKopteva", "divorced": true },
                { "id": "DmitriyKuzmin", "name": "Кузьмин Дмитрий", "gender": "male", "spouse": "LyubovKopteva" },
                
				{ "id": "KoptevaZoya", "name": "Коптева Зоя", "gender": "female", "parents": ["KoptevaNina", "KoptevaNikolay"], "spouse": "AndreevAndrey"},
                { "id": "AndreevAndrey", "name": "Андреев Андрей", "gender": "male", "spouse": "KoptevaZoya", "parents": ["MariyaFatkina", "ViktorAndreev"] },
                
                { "id": "IrinaSkvorcova", "name": "Скворцова Ирина", "gender": "female", "spouse": "AlexanderSkvorcov", "divorced": true },
                { "id": "DaryaSkvorcova", "name": "Скворцова Дарья", "gender": "female", "spouse": "AlexanderSkvorcov", "divorced": true },
                { "id": "AlexanderSkvorcov", "name": "Скворцов Александр", "gender": "male", "parents": ["Raya", "EvgeniySkvor"], "spouse": "ElenaSkvorcova"},
                { "id": "ElenaSkvorcova", "name": "Скворцова Елена", "gender": "female", "spouse": "AlexanderSkvorcov" }
            ]
        },
        {
            "level": 0,
            "people": [
                { "id": "DmitriyShevch", "name": "Шевчувянец Дмитрий Иванович", "gender": "male", "parents": ["IvanShevch"]},
                { "id": "OlegKom", "name": "Комюшевский Олег", "gender": "male", "parents": ["YuliaShevch"]},
			
                { "id": "FatkinMaxSon", "name": "Фатькин Максим Максимович", "gender": "male", "parents": ["FatkinaEvgen", "FatkinMaxDad"]},
			
                { "id": "ValeriyaF", "name": "Федотова Валерия Сергеевна", "gender": "female", "parents": ["OlesyaShevch", "FedotovSergey"] },
                { "id": "Veronika", "name": "Скворцова Вероника Николаевна", "gender": "female", "parents": ["ViktoriyaShevch", "NikolaySkvorcov"] },
                { "id": "Fedor", "name": "Андреев Фёдор Андреевич", "gender": "male", "parents": ["KoptevaZoya", "AndreevAndrey"]},
                { "id": "Efim", "name": "Андреев Ефим Андреевич", "gender": "male", "parents": ["KoptevaZoya", "AndreevAndrey"]},
                { "id": "Timofey", "name": "Васильев Тимофей Олегович", "gender": "male", "parents": ["LyubovKopteva", "OlegVasilyev"] },
                { "id": "AlexanderK", "name": "Кузьмин Александр Дмитриевич", "gender": "male", "parents": ["LyubovKopteva", "DmitriyKuzmin"] },
                { "id": "ValeriyaV", "name": "Веселова Валерия Евгеньевна", "gender": "female", "parents": ["LyubovKopteva", "EvgeniyVeselov"] },
				
                { "id": "Karina", "name": "Скворцова Карина", "gender": "female", "parents": ["IrinaSkvorcova", "AlexanderSkvorcov"] },
                { "id": "Klim", "name": "Скворцов Клим", "gender": "male", "parents": ["DaryaSkvorcova", "AlexanderSkvorcov"] },
                { "id": "Mark", "name": "Скворцов Марк", "gender": "male", "parents": ["DaryaSkvorcova", "AlexanderSkvorcov"] }
            ]
        }
    ]
};

const CONFIG = {
    cardWidth: 180,
    cardHeight: 130,
    xGap: 40,      
    familyGap: 180,
    levelHeight: 250
};

const peopleMap = new Map();
let state = { scale: 0.8, x: 0, y: 0, isDragging: false, startX: 0, startY: 0 };
let maxLevel = 0;

document.addEventListener('DOMContentLoaded', () => {
    initTree();
});

function initTree() {
    processData();
    const roots = findGlobalRoots();
    const positions = calculateLayout(roots);
    render(positions);
    setupInteractions();
}

function processData() {
    maxLevel = 0;
    familyData.generations.forEach(gen => {
        if (gen.level > maxLevel) maxLevel = gen.level;
        gen.people.forEach(p => {
            p.level = gen.level;
            p.children = [];
            peopleMap.set(p.id, p);
        });
    });

    peopleMap.forEach(p => {
        if (p.parents) {
            p.parents.forEach(parentId => {
                if (!parentId) return;
                const parent = peopleMap.get(parentId);
                if (parent && !parent.children.includes(p.id)) {
                    parent.children.push(p.id);
                }
            });
        }
    });
}

function getPartners(personId) {
    const list = [];
    const me = peopleMap.get(personId);
    if (!me) return [];

    if (me.spouse) {
        const spouse = peopleMap.get(me.spouse);
        if (spouse) list.push({ p: spouse, divorced: !!me.divorced });
    }

    peopleMap.forEach(other => {
        if (other.spouse === personId) {
            if (!list.find(item => item.p.id === other.id)) {
                list.push({ p: other, divorced: !!other.divorced });
            }
        }
    });
    return list;
}

function hasOwnFamily(person) {
    const partners = getPartners(person.id);
    const hasChildren = person.children && person.children.length > 0;
    return partners.length > 0 || hasChildren;
}

function findGlobalRoots() {
    const roots = [];
    peopleMap.forEach(p => {
        const realParents = (p.parents || []).filter(pid => pid && peopleMap.has(pid));
        const hasParents = realParents.length > 0;
        if (!hasParents) roots.push(p);
    });

    const finalRoots = [];
    const coveredIds = new Set();
    roots.sort((a, b) => b.level - a.level);

    roots.forEach(r => {
        if (!coveredIds.has(r.id)) {
            finalRoots.push(r);
            coveredIds.add(r.id);
            const partners = getPartners(r.id);
            partners.forEach(l => coveredIds.add(l.p.id));
        }
    });
    return finalRoots;
}

function findCommonChildren(p1, p2) {
    const res = [];
    peopleMap.forEach(p => {
        if (p.parents && p.parents.includes(p1) && p.parents.includes(p2)) res.push(p);
    });
    return res;
}

function calculateLayout(roots) {
    const positions = new Map();
    const metrics = new Map();
    const processed = new Set();
    
    function getFamilyWidth(person) {
        if (metrics.has(person.id)) return metrics.get(person.id);
        
        const partners = getPartners(person.id);
        
        let topRowWidth = CONFIG.cardWidth; 
        if (partners.length > 0) {
            topRowWidth += partners.length * (CONFIG.cardWidth + CONFIG.xGap);
        }

        let totalChildrenWidth = 0;
        let processedChildrenIds = new Set();

        partners.forEach((link) => {
            const partner = link.p;
            const commonChildren = findCommonChildren(person.id, partner.id);
            
            let pairChildrenWidth = 0;
            commonChildren.forEach((child, i) => {
                processedChildrenIds.add(child.id);
                const cw = getFamilyWidth(child);
                pairChildrenWidth += cw;
                const gap = hasOwnFamily(child) ? CONFIG.familyGap : CONFIG.xGap;
                if (i < commonChildren.length - 1) pairChildrenWidth += gap;
            });
            
            totalChildrenWidth += pairChildrenWidth;
            if (pairChildrenWidth > 0) totalChildrenWidth += CONFIG.familyGap; 
        });

        const myChildren = person.children || [];
        const soloChildren = myChildren
            .map(id => peopleMap.get(id))
            .filter(c => !processedChildrenIds.has(c.id));
            
        let soloWidth = 0;
        soloChildren.forEach((child, i) => {
             const cw = getFamilyWidth(child);
             soloWidth += cw;
             const gap = hasOwnFamily(child) ? CONFIG.familyGap : CONFIG.xGap;
             if (i < soloChildren.length - 1) soloWidth += gap;
        });
        
        if (soloWidth > 0) totalChildrenWidth += soloWidth;

        const w = Math.max(topRowWidth, totalChildrenWidth);
        metrics.set(person.id, w);
        return w;
    }
    function setPosition(person, startX, startY) {
        if (processed.has(person.id)) return;

        const myFullWidth = metrics.get(person.id);
        const partners = getPartners(person.id);
        
        const parentsBlockWidth = CONFIG.cardWidth + partners.length * (CONFIG.cardWidth + CONFIG.xGap);
        const peopleStartX = startX + (myFullWidth - parentsBlockWidth) / 2;
        
        positions.set(person.id, { x: peopleStartX, y: startY });
        processed.add(person.id);
        
        partners.forEach((link, i) => {
            const px = peopleStartX + (i + 1) * (CONFIG.cardWidth + CONFIG.xGap);
            positions.set(link.p.id, { x: px, y: startY });
            processed.add(link.p.id);
        });

        let currentChildX = startX;
        const processedChildrenIds = new Set();

        partners.forEach(link => {
            const children = findCommonChildren(person.id, link.p.id);
            const childrenToPlace = children.filter(c => !processed.has(c.id));
            
            if (childrenToPlace.length > 0) {
                let groupWidth = 0;
                childrenToPlace.forEach((c, i) => {
                    processedChildrenIds.add(c.id);
                    groupWidth += metrics.get(c.id);
                    if (i < childrenToPlace.length - 1) groupWidth += hasOwnFamily(c) ? CONFIG.familyGap : CONFIG.xGap;
                });

                const p1Pos = positions.get(person.id).x;
                const p2Pos = positions.get(link.p.id).x;
                const centerParents = (p1Pos + p2Pos + CONFIG.cardWidth) / 2;
                
                let groupStartX = centerParents - groupWidth / 2;
                
                if (groupStartX < currentChildX) groupStartX = currentChildX;

                const childY = startY + CONFIG.levelHeight;
                childrenToPlace.forEach(child => {
                     setPosition(child, groupStartX, childY);
                     groupStartX += metrics.get(child.id) + (hasOwnFamily(child) ? CONFIG.familyGap : CONFIG.xGap);
                });
                
                currentChildX = groupStartX + CONFIG.familyGap;
            } else {
                 if (children.length > 0) currentChildX += 50; 
            }
        });

        const allMyChildren = person.children || [];
        const soloChildren = allMyChildren
            .map(id => peopleMap.get(id))
            .filter(c => !processedChildrenIds.has(c.id) && !processed.has(c.id)); 

        if (soloChildren.length > 0) {
            let groupWidth = 0;
            soloChildren.forEach((c, i) => {
                groupWidth += metrics.get(c.id);
                if (i < soloChildren.length - 1) groupWidth += hasOwnFamily(c) ? CONFIG.familyGap : CONFIG.xGap;
            });

            const p1Pos = positions.get(person.id).x;
            const centerParent = p1Pos + CONFIG.cardWidth / 2;
            
            let groupStartX = centerParent - groupWidth / 2;
            if (groupStartX < currentChildX) groupStartX = currentChildX;

            const childY = startY + CONFIG.levelHeight;
            soloChildren.forEach(child => {
                 setPosition(child, groupStartX, childY);
                 groupStartX += metrics.get(child.id) + (hasOwnFamily(child) ? CONFIG.familyGap : CONFIG.xGap);
            });
        }
    }
    
    roots.forEach(root => getFamilyWidth(root));

    let currentX = 50;
    
    roots.forEach(root => {
        if (processed.has(root.id)) return;

        const myWidth = metrics.get(root.id);
        const y = (maxLevel - root.level) * CONFIG.levelHeight + 50;

        let placedChild = null;
        if (root.children) {
            placedChild = root.children.map(id => peopleMap.get(id)).find(c => positions.has(c.id));
        }

        if (placedChild) {
            const childPos = positions.get(placedChild.id);
            const childCenter = childPos.x + CONFIG.cardWidth / 2;
            const newX = childCenter - (myWidth / 2);
            setPosition(root, newX, y);
        } else {
            setPosition(root, currentX, y);
        }

        let maxUsedX = currentX;
        positions.forEach((pos) => {
            const rightEdge = pos.x + CONFIG.cardWidth;
            if (rightEdge > maxUsedX) maxUsedX = rightEdge;
        });
        currentX = maxUsedX + CONFIG.familyGap;
    });

    return positions;
}

function render(positions) {
    const treeEl = document.getElementById('family-tree');
    const svgEl = document.getElementById('svg-layer');
    
    Array.from(treeEl.children).forEach(c => {
        if(c.id !== 'svg-layer') c.remove();
    });
    
    let minX = Infinity; 
    positions.forEach((pos) => { if (pos.x < minX) minX = pos.x; });
    const xOffset = minX < 50 ? 50 - minX : 0;

    let maxX = 0, maxY = 0;

    positions.forEach((pos, id) => {
        pos.x += xOffset;

        const p = peopleMap.get(id);
        const el = document.createElement('div');
        el.className = `person ${p.gender}`;
        el.style.left = pos.x + 'px';
        el.style.top = pos.y + 'px';
        
        el.onmouseenter = () => highlightConnections(p.id, true);
        el.onmouseleave = () => highlightConnections(p.id, false);
        el.onclick = () => showInfo(p);
        
        const isDivorced = p.divorced || (p.spouse && peopleMap.get(p.spouse)?.divorced);
        const parts = p.name.split(' ');
        
        el.innerHTML = `
            <div class="person-card">
                ${isDivorced ? '<div class="divorce-badge" title="Развод">ex</div>' : ''}
                <div class="avatar">
                    ${p.photo ? `<img src="${p.photo}">` : (parts[1]?.[0] || parts[0][0])}
                </div>
                <div class="name">${parts[0]}</div>
                <div class="name" style="font-weight:400">${parts[1] || ''}</div>
            </div>
        `;
        treeEl.appendChild(el);
        maxX = Math.max(maxX, pos.x + CONFIG.cardWidth);
        maxY = Math.max(maxY, pos.y + CONFIG.levelHeight);
    });
    
    treeEl.style.width = (maxX + 200) + 'px';
    treeEl.style.height = (maxY + 200) + 'px';
    svgEl.style.width = treeEl.style.width;
    svgEl.style.height = treeEl.style.height;
    
    drawLines(positions, svgEl);
}

function highlightConnections(personId, isActive) {
    const elements = document.querySelectorAll('#svg-layer path, #svg-layer circle');
    elements.forEach(el => {
        const ids = (el.getAttribute('data-ids') || '').split(' ');
        if (ids.includes(personId)) {
            if (isActive) el.classList.add('highlight');
            else el.classList.remove('highlight');
        }
    });

    const cards = document.querySelectorAll('.person');
    cards.forEach(card => {
		//не ебу
    });
    
}

function drawLines(positions, svg) {
    svg.innerHTML = ''; 
    const processedPairs = new Set();
    const childrenWithLines = new Set(); 

    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `
        <marker id="dot" markerWidth="10" markerHeight="10" refX="5" refY="5">
            <circle cx="5" cy="5" r="3" fill="#64748b" />
        </marker>
    `;
    svg.appendChild(defs);

    peopleMap.forEach(p => {
        const pPos = positions.get(p.id);
        if (!pPos) return;

        const partners = getPartners(p.id);

        partners.forEach(link => {
            const partner = link.p;
            const sPos = positions.get(partner.id);
            if (!sPos) return;

            const pairId = [p.id, partner.id].sort().join('-');
            if (processedPairs.has(pairId)) return;
            processedPairs.add(pairId);

            const y = pPos.y + CONFIG.cardHeight / 2;
            const lineClass = link.divorced ? 'spouse-line divorced' : 'spouse-line';
            
            const spouseIds = [p.id, partner.id];

            if (Math.abs(pPos.x - sPos.x) < CONFIG.cardWidth * 2.5) {
                 if (pPos.x < sPos.x) {
                    createPath(svg, `M ${pPos.x + CONFIG.cardWidth} ${y} L ${sPos.x} ${y}`, lineClass, spouseIds);
                 } else {
                    createPath(svg, `M ${sPos.x + CONFIG.cardWidth} ${y} L ${pPos.x} ${y}`, lineClass, spouseIds);
                 }
            } else {
                createPath(svg, `M ${pPos.x + CONFIG.cardWidth} ${y} L ${sPos.x} ${y}`, lineClass, spouseIds);
            }

            const children = findCommonChildren(p.id, partner.id);
            if (children.length > 0) {
                children.forEach(c => childrenWithLines.add(c.id));
                const realCx1 = pPos.x + CONFIG.cardWidth / 2;
                const realCx2 = sPos.x + CONFIG.cardWidth / 2;
                const exactMidX = (realCx1 + realCx2) / 2;
                
                const allFamilyIds = [p.id, partner.id, ...children.map(c => c.id)];
                createCircle(svg, exactMidX, y, allFamilyIds);
                
                drawChildrenConnections(svg, exactMidX, y, children, positions, [p.id, partner.id]);
            }
        });
    });

    peopleMap.forEach(p => {
        const pPos = positions.get(p.id);
        if (!pPos) return;
        
        const allChildren = p.children || [];
        const soloChildrenIds = allChildren.filter(cid => !childrenWithLines.has(cid));
        const soloChildren = soloChildrenIds.map(id => peopleMap.get(id));

        if (soloChildren.length > 0) {
            const centerX = pPos.x + CONFIG.cardWidth / 2;
            const bottomY = pPos.y + CONFIG.cardHeight - 5; 
            drawChildrenConnections(svg, centerX, bottomY, soloChildren, positions, [p.id], true);
        }
    });
}
function drawChildrenConnections(svg, startX, startY, children, positions, parentIds, isSingleParent = false) {
    const branchY = startY + 40; 
    
    const allIds = [...parentIds, ...children.map(c => c.id)];
    
    createPath(svg, `M ${startX} ${startY} L ${startX} ${branchY}`, 'link-line', allIds);

    children.forEach(c => {
        const pos = positions.get(c.id);
        if (pos) {
            const childCx = pos.x + CONFIG.cardWidth / 2;
            const childTopY = pos.y;
            
            const branchIds = [...parentIds, c.id];
            
            const d = `M ${startX} ${branchY} L ${childCx} ${branchY} L ${childCx} ${childTopY}`;
            createPath(svg, d, 'link-line', branchIds);
        }
    });
}

function createPath(svg, d, cls, relatedIds = []) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', cls);
    if (relatedIds.length > 0) {
        path.setAttribute('data-ids', relatedIds.join(' '));
    }
    svg.appendChild(path);
}
function createCircle(svg, cx, cy, relatedIds = []) {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', cx);
    circle.setAttribute('cy', cy);
    circle.setAttribute('r', 4);
    circle.setAttribute('fill', '#64748b');
    if (relatedIds.length > 0) {
        circle.setAttribute('data-ids', relatedIds.join(' '));
    }
    svg.appendChild(circle);
}

function setupInteractions() {
    const wrap = document.querySelector('.tree-wrapper');
    const tree = document.getElementById('family-tree');

    const updateTransform = () => {
        if (state.scale < 0.1) state.scale = 0.1;
        if (state.scale > 3) state.scale = 3;
        tree.style.transform = `translate(${state.x}px, ${state.y}px) scale(${state.scale})`;
    };

    document.getElementById('zoom-in').onclick = () => { state.scale *= 1.1; updateTransform(); };
    document.getElementById('zoom-out').onclick = () => { state.scale /= 1.1; updateTransform(); };
    document.getElementById('reset-view').onclick = () => { 
        state.scale = 0.8; 
        state.x = 50; 
        state.y = 50; 
        updateTransform(); 
    };

    wrap.onmousedown = e => {
        state.isDragging = true;
        state.startX = e.clientX - state.x;
        state.startY = e.clientY - state.y;
        wrap.style.cursor = 'grabbing';
    };
    
    window.addEventListener('mouseup', () => {
        state.isDragging = false;
        wrap.style.cursor = 'grab';
    });

    window.addEventListener('mousemove', e => {
        if (!state.isDragging) return;
        e.preventDefault();
        state.x = e.clientX - state.startX;
        state.y = e.clientY - state.startY;
        updateTransform();
    });

    let initialPinchDistance = null;
    let initialScale = null;

    wrap.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
            state.isDragging = true;
            state.startX = e.touches[0].clientX - state.x;
            state.startY = e.touches[0].clientY - state.y;
        } else if (e.touches.length === 2) {
            state.isDragging = false;
            initialPinchDistance = getDistance(e.touches);
            initialScale = state.scale;
        }
    }, { passive: false });

    wrap.addEventListener('touchmove', (e) => {
        e.preventDefault();

        if (e.touches.length === 1 && state.isDragging) {
            state.x = e.touches[0].clientX - state.startX;
            state.y = e.touches[0].clientY - state.startY;
            updateTransform();
        } else if (e.touches.length === 2 && initialPinchDistance) {
            const currentDistance = getDistance(e.touches);
            const scaleFactor = currentDistance / initialPinchDistance;
            state.scale = initialScale * scaleFactor;
            updateTransform();
        }
    }, { passive: false });

    wrap.addEventListener('touchend', () => {
        state.isDragging = false;
        initialPinchDistance = null;
    });

    function getDistance(touches) {
        return Math.hypot(
            touches[0].clientX - touches[1].clientX,
            touches[0].clientY - touches[1].clientY
        );
    }

    document.getElementById('search').oninput = (e) => {
        const val = e.target.value.toLowerCase();
        document.querySelectorAll('.person').forEach(el => {
            const text = el.innerText.toLowerCase();
            const match = text.includes(val) || val === '';
            el.style.opacity = match ? 1 : 0.1;
            el.style.transform = match ? 'scale(1)' : 'scale(0.9)';
        });
    };

    state.x = 50; state.y = 50;
    updateTransform();
}

function showInfo(p) {
    const panel = document.getElementById('info-panel');
    panel.classList.add('active');
    
    const partners = getPartners(p.id);
    const partnersHtml = partners.length 
        ? partners.map(l => `<li>${l.p.name} ${l.divorced ? '<span style="color:red">(Развод)</span>' : ''}</li>`).join('') 
        : 'Нет';

    const parentsNames = (p.parents||[]).map(id => peopleMap.get(id)?.name).join(', ') || 'Нет данных';
    
    const content = panel.querySelector('.info-content') || panel.appendChild(document.createElement('div'));
    
    content.innerHTML = `
        <h2 style="margin-bottom:10px; color:var(--text-main);">${p.name}</h2>
        <div class="avatar" style="width:120px; height:120px; margin: 20px auto; font-size: 3rem;">
            ${p.photo ? `<img src="${p.photo}">` : p.name[0]}
        </div>
        <div style="background:var(--bg-color); padding:15px; border-radius:8px; margin-bottom:15px;">
             <p><strong>Пол:</strong> ${p.gender === 'male' ? 'Мужской' : 'Женский'}</p>
             <p style="margin-top:5px;"><strong>Родители:</strong><br> ${parentsNames}</p>
        </div>
        <div style="margin-bottom:15px;">
            <strong>Супруги:</strong>
            <ul style="padding-left:20px; margin-top:5px;">${partnersHtml}</ul>
        </div>
        <hr style="border:0; border-top:1px solid var(--control-border); margin:20px 0;">
        <p style="color:var(--text-secondary); line-height:1.6;">${p.description || 'Описание отсутствует.'}</p>
    `;
    
    document.getElementById('close-info').onclick = () => panel.classList.remove('active');
}