const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Start seeding...');

    // 1. Create Default Admin User
    // Password is 'admin123' hashed with bcrypt (salt 10)
    const passwordHash = '$2b$10$EpWa/5gHq.dG5q/eK.7.OO/5.7.7.7.7.7.7.7.7.7.7'; // Placeholder hash, in real app use bcrypt to generate
    // Actually, let's just make a user for now if needed, or skip if auth isn't strict yet.
    // We'll create a user but the hash above is just random junk, so login won't work unless we use real hash.
    // Better to use the 'register' endpoint to create first user, or include bcrypt here?
    // Let's include bcrypt here to make it functional.

    const bcrypt = require('bcrypt');
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);

    const admin = await prisma.user.upsert({
        where: { username: 'admin' },
        update: {},
        create: {
            username: 'admin',
            password: hashedAdminPassword,
        },
    });
    console.log({ admin });

    // 2. Create Sectors
    const sectorsData = [
        {
            id: 'textile',
            name: 'Textile & Apparel',
            desc: 'From cotton cultivation to fashion, promoting integrated value chains. Ethiopia is rapidly becoming Africa\'s hub for textile manufacturing due to competitive labor costs and clean energy.',
            image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=2072&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'Ginning', count: 12 },
                { name: 'Spinning', count: 8 },
                { name: 'Weaving & Knitting', count: 15 },
                { name: 'Garmenting', count: 45 }
            ]),
            stats: JSON.stringify([
                { label: 'Export Value', value: '$150M+' },
                { label: 'Employment', value: '45,000+' },
                { label: 'FDI Projects', value: '30+' }
            ])
        },
        {
            id: 'leather',
            name: 'Leather & Leather Products',
            desc: 'Enhancing value addition in one of Ethiopia\'s oldest export sectors. Producing high-quality leather goods including footwear, gloves, and bags for the international market.',
            image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=2070&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'Tanning', count: 20 },
                { name: 'Footwear', count: 25 },
                { name: 'Leather Goods', count: 18 }
            ]),
            stats: JSON.stringify([
                { label: 'Export Value', value: '$80M+' },
                { label: 'Employment', value: '15,000+' }
            ])
        },
        {
            id: 'metal',
            name: 'Metal & Engineering',
            desc: 'Building the foundation for heavy industry and automotive assembly. Focusing on import substitution for construction materials and automotive components.',
            image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'Basic Metals', count: 10 },
                { name: 'Automotive Assembly', count: 5 },
                { name: 'Machinery', count: 8 }
            ]),
            stats: JSON.stringify([
                { label: 'Market Share', value: '40%' },
                { label: 'Employment', value: '12,000+' }
            ])
        },
        {
            id: 'chemical',
            name: 'Chemical & Construction Inputs',
            desc: 'Supporting cement, ceramics, and chemical processing industries. Critical for infrastructure development and industrial inputs.',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'Cement', count: 15 },
                { name: 'Ceramics', count: 8 },
                { name: 'Paints & Varnishes', count: 12 }
            ]),
            stats: JSON.stringify([
                { label: 'Production Growth', value: '15%' },
                { label: 'Domestic Demand Met', value: '60%' }
            ])
        },
        {
            id: 'food',
            name: 'Food & Beverage',
            desc: 'Agro-processing for value addition and export quality assurance. Leveraging Ethiopia\'s agricultural potential to produce processed foods and beverages.',
            image: 'https://images.unsplash.com/photo-1516919549055-a0ae65d911b3?q=80&w=2070&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'Edible Oils', count: 20 },
                { name: 'Beverages', count: 15 },
                { name: 'Meat Processing', count: 10 }
            ]),
            stats: JSON.stringify([
                { label: 'Export Revenue', value: '$200M' },
                { label: 'Farmers Linked', value: '100,000+' }
            ])
        },
        {
            id: 'pharma',
            name: 'Pharmaceuticals',
            desc: 'Ensuring health security through local production of essential medicines. Moving towards GMP compliance and export to regional markets.',
            image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2030&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'Formulation', count: 8 },
                { name: 'Medical Supplies', count: 12 }
            ]),
            stats: JSON.stringify([
                { label: 'Market Coverage', value: '25%' },
                { label: 'Investment', value: '$50M+' }
            ])
        }
    ];

    for (const s of sectorsData) {
        const sector = await prisma.sector.upsert({
            where: { id: s.id },
            update: {},
            create: s,
        });
        console.log(`Created sector with id: ${sector.id}`);
    }

    // 3. Create News
    const newsData = [
        {
            title: 'MIDI Signs MoU with Global Textile Giants',
            date: '2024-03-15',
            status: 'Published',
            summary: 'New partnership aims to boost textile exports by 50% over the next two years through technology transfer.',
            image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop',
            content: 'The Manufacturing Industry Development Institute (MIDI) has signed a Memorandum of Understanding with three major global textile manufacturers. This agreement paves the way for advanced technology adoption in local factories...'
        },
        {
            title: 'Annual Manufacturing Expo Announced',
            date: '2024-04-10',
            status: 'Published',
            summary: 'The biggest industrial trade fair in East Africa will be hosted in Addis Ababa this coming June.',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
            content: 'MIDI is proud to announce the return of the "Ethiopia Makes" operational expo. Over 500 exhibitors from around the world are expected to participate...'
        },
        {
            title: 'New Policy to Support Leather Exporters',
            date: '2024-02-28',
            status: 'Archived',
            summary: 'Government introduces tax incentives for value-added leather product exports.',
            image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=2070&auto=format&fit=crop',
            content: 'In a bid to revitalize the leather sector, the Minister of Industry announced a new fiscal package aimed at companies exporting finished leather goods...'
        }
    ];

    for (const n of newsData) {
        const news = await prisma.news.create({
            data: n,
        });
        console.log(`Created news with id: ${news.id}`);
    }

    // 4. Create Content (Home/About/Contact)
    const homeContent = {
        hero: [
            {
                title: "Empowering Industry, Transforming Ethiopia",
                subtitle: "The Manufacturing Industry Development Institute (MIDI) is the premier government body dedicated to accelerating Ethiopia's industrial transformation.",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
                cta: "Explore Our Sectors",
                link: "/sectors",
                secondaryCta: "Our Services",
                secondaryLink: "/about"
            },
            {
                title: "Sustainable Manufacturing for a Green Future",
                subtitle: "Leading the charge in eco-friendly industrial parks and sustainable production practices.",
                image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=2070&auto=format&fit=crop",
                cta: "View Sustainability Projects",
                link: "/projects",
                secondaryCta: "Contact Us",
                secondaryLink: "/contact"
            },
            {
                title: "Investment Opportunities in Ethiopia",
                subtitle: "Discover high-potential sectors and incentives for foreign and domestic investors.",
                image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
                cta: "Invest in Ethiopia",
                link: "/invest",
                secondaryCta: "Download Guide",
                secondaryLink: "/resources"
            }
        ],
        stats: [
            { label: "Sectors Supported", value: "10+" },
            { label: "Active Factories", value: "2,500+" },
            { label: "Jobs Created", value: "150k+" }
        ],
        impact: [
            {
                title: "Leather Exports Hit Record High",
                impact: "Economic Growth",
                description: "Our strategic support for leather manufacturers has resulted in a 40% increase in export revenue this fiscal year.",
                image: "https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=2070&auto=format&fit=crop"
            },
            {
                title: "Agro-Processing Industrial Park Launch",
                impact: "Infrastructure",
                description: "New state-of-the-art facility opens in Hawassa, creating 15,000 new jobs and boosting local value addition.",
                image: "https://images.unsplash.com/photo-1516919549055-a0ae65d911b3?q=80&w=2070&auto=format&fit=crop"
            }
        ],
        digital: {
            title: "Revolutionizing the Manufacturing Sector",
            subtitle: "We are implementing cutting-edge digital solutions to enhance productivity, transparency, and global competitiveness.",
            stats: {
                target: "Digital 2030",
                value: "75%",
                label: "Digitization Complete"
            }
        },
        partners: [
            { name: "UNIDO", logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=200&fit=crop" },
            { name: "World Bank", logo: "https://images.unsplash.com/photo-1554774853-719586f8c277?w=200&h=200&fit=crop" },
            { name: "GIZ", logo: "https://images.unsplash.com/photo-1569025743873-ea9f969845eb?w=200&h=200&fit=crop" },
            { name: "JICA", logo: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=200&h=200&fit=crop" }
        ]
    };

    const aboutContent = {
        mission: {
            title: "Our Mission",
            desc: "To enable the manufacturing industry to be competitive globally by providing comprehensive support in technology, investment promotion, and capacity building.",
            points: ["Technology Transfer", "Investment Promotion", "Capacity Building"]
        },
        vision: {
            title: "Our Vision",
            desc: "To see a globally competitive manufacturing industry that plays a leading role in the country's economy by 2030.",
            points: ["Global Competitiveness", "Economic Leadership", "Sustainable Growth"]
        },
        values: {
            title: "Core Values",
            desc: "The principles that guide our every action.",
            points: ["Excellence", "Innovation", "Integrity", "Collaboration"]
        },
        pillars: [
            { title: "Industrial Parks", desc: "Developing world-class industrial ecosystems." },
            { title: "Strategic FDI", desc: "Attracting high-quality foreign direct investment." },
            { title: "Digital Industry", desc: "Modernizing manufacturing through digital transformation." }
        ],
        leaders: {
            director: { name: 'Dr. Milkesa Jagema', title: 'General Director', quote: 'Industrialization is the path to prosperity.', image: '/Logo.png' },
            deputyDirector: { name: 'Mr. Seleshi', title: 'Deputy Director', quote: 'We are committed to supporting our strategic sectors.', image: '/Logo.png' },
            sectorDirector: { name: 'Dr. Hadegu', title: 'Deputy Director', quote: 'Quality is our non-negotiable standard.', image: '/Logo.png' }
        }
    };

    const contactContent = {
        hero: {
            subtitle: 'Let\'s Work Together'
        },
        info: {
            title: 'Get in Touch',
            description: 'Our team is ready to assist you with any inquiries regarding the manufacturing sector.'
        },
        contactCards: [
            { title: 'Headquarters', detail: '4 Kilo, King George VI Avenue, Addis Ababa, Ethiopia' },
            { title: 'Phone Support', detail: '+251 11 123 4567 / +251 11 123 4568' },
            { title: 'Email Us', detail: 'info@midi.gov.et / support@midi.gov.et' }
        ],
        form: {
            title: 'Send us a Message'
        }
    };

    await prisma.content.upsert({
        where: { key: 'home' },
        update: { value: JSON.stringify(homeContent) },
        create: { key: 'home', value: JSON.stringify(homeContent) },
    });

    await prisma.content.upsert({
        where: { key: 'about' },
        update: { value: JSON.stringify(aboutContent) },
        create: { key: 'about', value: JSON.stringify(aboutContent) },
    });

    await prisma.content.upsert({
        where: { key: 'contact' },
        update: { value: JSON.stringify(contactContent) },
        create: { key: 'contact', value: JSON.stringify(contactContent) },
    });

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
