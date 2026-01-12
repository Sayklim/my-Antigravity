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
            email: 'admin@midi.gov.et',
            password: hashedAdminPassword,
        },
    });
    console.log({ admin });

    // 2. Create Sectors
    const sectorsData = [
        {
            id: 'textile',
            name: 'ጨርቃጨርቅ እና አልባሳት',
            desc: 'ከጥጥ ልማት እስከ ፋሽን ዲዛይን፤ የተሟላ የእሴት ሰንሰለትን በማልማት ኢትዮጵያን የአፍሪካ የጨርቃጨርቅ ማዕከል ማድረግ።',
            image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=2072&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'ጥጥ መዳመጥ', count: 12 },
                { name: 'ፈትል', count: 8 },
                { name: 'ሽመና እና ሹራብ', count: 15 },
                { name: 'ልብስ ስፌት', count: 45 }
            ]),
            stats: JSON.stringify([
                { label: 'የኤክስፖርት ገቢ', value: '$150M+' },
                { label: 'የስራ እድል', value: '45,000+' },
                { label: 'የውጭ ኢንቨስትመንት', value: '30+' }
            ])
        },
        {
            id: 'leather',
            name: 'ቆዳ እና የቆዳ ውጤቶች',
            desc: 'በኢትዮጵያ አንጋፋ የኤክስፖርት ዘርፍ ላይ እሴት በመጨመር ከፍተኛ ጥራት ያላቸውን ጫማዎችን እና ቦርሳዎችን ለአለም ገበያ ማቅረብ።',
            image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=2070&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'ቆዳ ፋብሪካ', count: 20 },
                { name: 'ጫማ', count: 25 },
                { name: 'የቆዳ ውጤቶች', count: 18 }
            ]),
            stats: JSON.stringify([
                { label: 'የኤክስፖርት ገቢ', value: '$80M+' },
                { label: 'የስራ እድል', value: '15,000+' }
            ])
        },
        {
            id: 'metal',
            name: 'ብረታ ብረት እና ኢንጂነሪንግ',
            desc: 'ለከባድ ኢንዱስትሪ መሰረት መጣል፤ የግንባታ እቃዎች እና የመኪና መገጣጠሚያ ኢንዱስትሪዎችን ማስፋፋት።',
            image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'ብረት ምርት', count: 10 },
                { name: 'መኪና መገጣጠም', count: 5 },
                { name: 'ማሽነሪ', count: 8 }
            ]),
            stats: JSON.stringify([
                { label: 'የገበያ ድርሻ', value: '40%' },
                { label: 'የስራ እድል', value: '12,000+' }
            ])
        },
        {
            id: 'chemical',
            name: 'ኬሚካል እና ኮንስትራክሽን',
            desc: 'የሲሚንቶ፣ የሴራሚክስ እና የኬሚካል ማቀነባበሪያ ኢንዱስትሪዎችን መደገፍ ለሀገር ግንባታ ወሳኝ ሚና ይጫወታል።',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'ሲሚንቶ', count: 15 },
                { name: 'ሴራሚክስ', count: 8 },
                { name: 'ቀለም እና ኬሚካል', count: 12 }
            ]),
            stats: JSON.stringify([
                { label: 'የምርት እድገት', value: '15%' },
                { label: 'የሀገር ውስጥ ፍላጎት', value: '60%' }
            ])
        },
        {
            id: 'food',
            name: 'ምግብ እና መጠጥ',
            desc: 'የግብርና ምርቶችን ወደ ኢንዱስትሪ ምርት በመቀየር እሴት መጨመር እና የኤክስፖርት ደረጃቸውን መጠበቅ።',
            image: 'https://images.unsplash.com/photo-1516919549055-a0ae65d911b3?q=80&w=2070&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'ዘይት ፋብሪካዎች', count: 20 },
                { name: 'መጠጦች', count: 15 },
                { name: 'ሥጋ እና ወተት', count: 10 }
            ]),
            stats: JSON.stringify([
                { label: 'የኤክስፖርት ገቢ', value: '$200M' },
                { label: 'አርሶ አደሮች', value: '100,000+' }
            ])
        },
        {
            id: 'pharma',
            name: 'ፋርማሲዩቲካል',
            desc: 'መሰረታዊ የመድሃኒት ምርቶችን በሀገር ውስጥ በማምረት የጤና ደህንነትን ማረጋገጥ እና ወደ ጎረቤት ሀገራት መላክ።',
            image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2030&auto=format&fit=crop',
            subSectors: JSON.stringify([
                { name: 'መድሃኒት ቅመማ', count: 8 },
                { name: 'የህክምና ቁሶች', count: 12 }
            ]),
            stats: JSON.stringify([
                { label: 'የገበያ ሽፋን', value: '25%' },
                { label: 'ኢንቨስትመንት', value: '$50M+' }
            ])
        }
    ];

    for (const s of sectorsData) {
        const sector = await prisma.sector.upsert({
            where: { id: s.id },
            update: s, // Force update definition
            create: s,
        });
        console.log(`Created sector with id: ${sector.id}`);
    }

    // 3. Create News
    const newsData = [
        {
            title: 'ኢንስቲትዩቱ ከዓለም አቀፍ የጨርቃጨርቅ ኩባንያዎች ጋር ስምምነት ተፈራረመ',
            date: '2024-03-15',
            status: 'Published',
            summary: 'ስምምነቱ በሚቀጥሉት ሁለት ዓመታት የጨርቃጨርቅ ምርቶችን የውጭ ንግድ ገቢ በ50% ለማሳደግ ያለመ ነው።',
            image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop',
            content: 'የማምረት ኢንዱስትሪ ልማት ኢንስቲትዩት ከሶስት ግዙፍ ዓለም አቀፍ የጨርቃጨርቅ አምራቾች ጋር የመግባቢያ ሰነድ ተፈራረመ። ይህ ስምምነት ለአገር ውስጥ ፋብሪካዎች የቴክኖሎጂ ሽግግር ለማድረግ ከፍተኛ ሚና ይጫወታል...'
        },
        {
            title: 'ዓመታዊው የኢንዱስትሪ ኤግዚቢሽን በአዲስ አበባ ሊካሄድ ነው',
            date: '2024-04-10',
            status: 'Published',
            summary: 'በምስራቅ አፍሪካ ግዙፉ የኢንዱስትሪ ንግድ ትርዒት በመጪው ሰኔ ወር ይካሄዳል።',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
            content: 'ኢንስቲትዩቱ "ኢትዮጵያ ታምርት" የተሰኘውን አመታዊ የንግድ ትርዒት እና ኤግዚቢሽን በድምቀት ለማካሄድ ዝግጅቱን አጠናቋል። ከ500 በላይ አምራቾች ይሳተፋሉ ተብሎ ይጠበቃል...'
        },
        {
            title: 'ለቆዳ ውጤቶች ላኪዎች አዲስ የማበረታቻ ፓኬጅ ይፋ ተደረገ',
            date: '2024-02-28',
            status: 'Archived',
            summary: 'መንግስት እሴት ለተጨመረባቸው የቆዳ ምርቶች አዲስ የታክስ ማበረታቻ አዘጋጀ።',
            image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=2070&auto=format&fit=crop',
            content: 'የቆዳ ኢንዱስትሪውን ለማነቃቃት ታስቦ የተዘጋጀው ይህ የማበረታቻ ፓኬጅ፤ የተጠናቀቁ የቆዳ ውጤቶችን ወደ ውጭ ለሚልኩ ፋብሪካዎች ቅድሚያ ይሰጣል...'
        }
    ];

    for (const n of newsData) {
        // Simple duplicate check or just creating generic
        const news = await prisma.news.create({
            data: n,
        });
        console.log(`Created news with id: ${news.id}`);
    }

    // 3.5 Create Information Center Items
    const infoData = [
        {
            title: 'የኢንዱስትሪ ፖሊሲ ሰነድ 2025',
            description: 'የኢትዮጵያ አዲሱ የኢንዱስትሪ ልማት ፖሊሲ እና ስትራቴጂ ሰነድ። ሙሉ ዝርዝሮችን ይመልከቱ።',
            link: 'https://example.com/policy-2025',
            category: 'Policy',
            type: 'Article'
        },
        {
            title: 'የኢንቨስትመንት እድሎች በጨርቃጨርቅ ዘርፍ',
            description: 'በጨርቃጨርቅ ዘርፍ ላሉ ባለሃብቶች የተዘጋጀ የኢንቨስትመንት መመሪያ እና እድሎች።',
            link: 'https://example.com/textile-investment',
            category: 'Investment',
            type: 'Article'
        },
        {
            title: 'የኢንዱስትሪ ፓርኮች ጉብኝት - ቪዲዮ',
            description: 'በሀዋሳ፣ ቆምቦልቻ እና ባህር ዳር የሚገኙ የኢንዱስትሪ ፓርኮችን በቪዲዮ ይመልከቱ።',
            link: 'https://youtube.com/watch?v=example',
            category: 'Media',
            type: 'Video'
        },
        {
            title: 'የቴክኖሎጂ ሽግግር መመሪያ',
            description: 'ለአምራች ድርጅቶች የቴክኖሎጂ ሽግግር እና ዘመናዊነት መመሪያ።',
            link: 'https://example.com/tech-transfer',
            category: 'Training',
            type: 'Article'
        }
    ];

    for (const info of infoData) {
        const item = await prisma.informationCenter.create({
            data: info
        });
        console.log(`Created information item with id: ${item.id}`);
    }

    // 3.6 Create Downloads
    const downloadsData = [
        {
            title: 'የኢንዱስትሪ ፖሊሲ ሰነድ PDF',
            description: 'የኢትዮጵያ የኢንዱስትሪ ልማት ፖሊሲ ሙሉ ሰነድ በPDF ቅርጸት።',
            fileUrl: '/downloads/industrial-policy-2025.pdf',
            category: 'Policy',
            size: '2.5 MB'
        },
        {
            title: 'የኢንቨስትመንት ማመልከቻ ቅጽ',
            description: 'ለውጭ እና ለሀገር ውስጥ ባለሃብቶች የኢንቨስትመንት ማመልከቻ ቅጽ።',
            fileUrl: '/downloads/investment-application-form.pdf',
            category: 'Forms',
            size: '850 KB'
        },
        {
            title: 'የአመታዊ ሪፖርት 2023',
            description: 'የ2023 ዓ.ም የኢንስቲትዩቱ አመታዊ እንቅስቃሴ ሪፖርት።',
            fileUrl: '/downloads/annual-report-2023.pdf',
            category: 'Reports',
            size: '5.2 MB'
        },
        {
            title: 'የኤክስፖርት ማበረታቻ መመሪያ',
            description: 'ለላኪዎች የተዘጋጀ የኤክስፖርት ማበረታቻ እና ድጋፍ መመሪያ።',
            fileUrl: '/downloads/export-incentives-guide.pdf',
            category: 'Guides',
            size: '1.8 MB'
        }
    ];

    for (const download of downloadsData) {
        const item = await prisma.download.create({
            data: download
        });
        console.log(`Created download with id: ${item.id}`);
    }

    // 4. Create Content (Home/About/Contact)
    const homeContent = {
        settings: {
            heroTitle: "የኢትዮጵያ የማምረት ኢንዱስትሪ ልማት ኢንስቲትዩት",
            impactTitle: "አገልግሎቶቻችን በተግባር",
            finalCta: {
                title: "የሀገራችንን ኢንዱስትሪ አብረን እናዘምን",
                description: "ለአምራች ድርጅቶች የምንሰጠው ድጋፍ ለሀገር ኢኮኖሚ የጀርባ አጥንት ነው። አሁኑኑ ተባባሪ በመሆን የኢንዱስትሪ ሽግግሩን ይቀላቀሉ።",
                image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=60&w=1200",
                primaryBtn: "አገልግሎታችንን ይጠይቁ",
                secondaryBtn: "ያግኙን"
            }
        },
        hero: [
            {
                title: "ኢንዱስትሪን ማብቃት፣ ኢትዮጵያን መለወጥ",
                subtitle: "የማምረት ኢንዱስትሪ ልማት ኢንስቲትዩት በቴክኖሎጂ ሽግግር፣ በአቅም ግንባታ እና በኢንቨስትመንት ማስፋፊያ የኢትዮጵያን የኢንዱስትሪ ጉዞ ያፋጥናል።",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
                cta: "ዘርፎችን ይጎብኙ",
                link: "/sectors",
                secondaryCta: "አገልግሎቶች",
                secondaryLink: "/about"
            },
            {
                title: "ለአረንጓዴ እና ዘላቂ ልማት እንሰራለን",
                subtitle: "ኢኮ-ፍሬንድሊ የሆኑ የኢንዱስትሪ ፓርኮችን እና የምርት ሂደቶችን በመተግበር ቀዳሚ ነን።",
                image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=2070&auto=format&fit=crop",
                cta: "የፕሮጀክት ልማቶች",
                link: "/projects",
                secondaryCta: "ያግኙን",
                secondaryLink: "/contact"
            },
            {
                title: "የኢንቨስትመንት እድሎች በኢትዮጵያ",
                subtitle: "ለሀገር ውስጥ እና ለውጭ ባለሃብቶች የተመቻቹ ዘርፎችን እና ማበረታቻዎችን ይመልከቱ።",
                image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
                cta: "ኢንቨስትመንት መረጃ",
                link: "/invest",
                secondaryCta: "መመሪያ ያውርዱ",
                secondaryLink: "/resources"
            }
        ],
        stats: [
            { label: "የተደገፉ ዘርፎች", value: "10+" },
            { label: "ንቁ ፋብሪካዎች", value: "2,500+" },
            { label: "የተፈጠረ የስራ እድል", value: "150ሺ+" }
        ],
        impact: [
            {
                title: "የቆዳ ውጤቶች ኤክስፖርት እድገት",
                impact: "ኢኮኖሚያዊ እድገት",
                description: "ለቆዳ ፋብሪካዎች በሰጠነው ስትራቴጂያዊ ድጋፍ የኤክስፖርት ገቢ በ40% አድጓል።",
                image: "https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=2070&auto=format&fit=crop"
            },
            {
                title: "የአግሮ-ፕሮሰሲንግ ፓርክ ምረቃ",
                impact: "መሰረተ ልማት",
                description: "በሃዋሳ የተመረቀው አዲሱ ፓርክ ለ15,000 ዜጎች የስራ እድል የፈጠረ ሲሆን የአርሶ አደሩን ምርት እሴት ይጨምራል።",
                image: "https://images.unsplash.com/photo-1516919549055-a0ae65d911b3?q=80&w=2070&auto=format&fit=crop"
            }
        ],
        digital: {
            title: "የማምረቻ ኢንዱስትሪውን ዲጂታይዝ ማድረግ",
            subtitle: "ምርታማነትን፣ ግልጽነትን እና ዓለም አቀፍ ተወዳዳሪነትን ለማሳደግ ዘመናዊ የዲጂታል መፍትሄዎችን እየተገበርን ነው።",
            stats: {
                target: "ዲጂታል ኢትዮጵያ",
                value: "75%",
                label: "የዲጂታይዜሽን ሽፋን"
            },
            features: [
                { icon: 'Cpu', text: 'አይኦቲ (IoT) ትስስር', desc: 'የማሽኖች እና የመረጃ ትስስር' },
                { icon: 'Server', text: 'የክላውድ መሰረተ ልማት', desc: 'ደህንነቱ የተጠበቀ የመረጃ ማከማቻ' },
                { icon: 'ShieldCheck', text: 'የሳይበር ደህንነት', desc: 'የዲጂታል ንብረት ጥበቃ' },
                { icon: 'Wifi', text: 'ስማርት ፋብሪካ', desc: 'ሙሉ በሙሉ የተገናኘ ሲስተም' }
            ]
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
            title: "ተልዕኮ",
            desc: "በቴክኖሎጂ፣ በኢንቨስትመንት ማስፋፊያ እና በአቅም ግንባታ ሁለንተናዊ ድጋፍ በመስጠት የአምራች ኢንዱስትሪው በዓለም ገበያ ተወዳዳሪ እንዲሆን ማስቻል።",
            points: ["የቴክኖሎጂ ሽግግር", "የኢንቨስትመንት ማስፋፊያ", "የአቅም ግንባታ"]
        },
        vision: {
            title: "ራዕይ",
            desc: "በ2022 ዓ.ም የአምራች ኢንዱስትሪው ለሀገሪቱ ኢኮኖሚ መሪ ሚና ሲጫወት እና በዓለም አቀፍ ደረጃ ተወዳዳሪ ሆኖ ማየት።",
            points: ["ዓለም አቀፍ ተወዳዳሪነት", "የኢኮኖሚ መሪነት", "ዘላቂ እድገት"]
        },
        values: {
            title: "እሴቶች",
            desc: "ተቋማችንን የሚመሩ ዋና ዋና እሴቶች።",
            points: ["ልህቀት", "ፈጠራ", "ታማኝነት", "ትብብር"]
        },
        pillars: [
            { title: "የኢንዱስትሪ ፓርኮች", desc: "ዓለም አቀፍ ደረጃቸውን የጠበቁ የኢንዱስትሪ ፓርኮችን ማልማት።" },
            { title: "ስትራቴጂያዊ ኢንቨስትመንት", desc: "ጥራት ያለው የውጭ ቀጥታ ኢንቨስትመንትን መሳብ።" },
            { title: "ዲጂታል ኢንዱስትሪ", desc: "ዘርፉን በዲጂታል ቴክኖሎጂ ማዘመን።" }
        ],
        leaders: {
            director: { name: 'ዶ/ር ሚልኬሳ ጃገማ', title: 'ዋና ዳይሬክተር', quote: 'ኢንዱስትሪ ልማት ለብልጽግናችን መሰረት ነው።', image: '/Logo.png' },
            deputyDirector: { name: 'አቶ ስለሺ', title: 'ምክትል ዳይሬክተር', quote: 'ስትራቴጂያዊ የሆኑ የኢንዱስትሪ ዘርፎችን ለመደገፍ ቁርጠኛ ነን።', image: '/Logo.png' },
            sectorDirector: { name: 'ዶ/ር ሃድጉ', title: 'ምክትል ዳይሬክተር', quote: 'ጥራት የኢንዱስትሪ ልማታችን ማረጋገጫ ነው።', image: '/Logo.png' }
        }
    };

    const contactContent = {
        hero: {
            subtitle: 'አብረን እንስራ'
        },
        info: {
            title: 'ያግኙን',
            description: 'ቡድናችን ስለ ማምረት ኢንዱስትሪ ዘርፍ ላለዎት ማንኛውም ጥያቄ ምላሽ ለመስጠት ዝግጁ ነው።'
        },
        contactCards: [
            { title: 'ዋና መስሪያ ቤት', detail: '4 ኪሎ፣ ንጉስ ጆርጅ 6ኛ ጎዳና፣ አዲስ አበባ፣ ኢትዮጵያ' },
            { title: 'ስልክ ቁጥር', detail: '+251 11 123 4567 / +251 11 123 4568' },
            { title: 'ኢሜይል', detail: 'info@midi.gov.et / support@midi.gov.et' }
        ],
        form: {
            title: 'መልእክት ይላኩ'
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

    const footerContent = {
        description: "የማምረት ኢንዱስትሪ ልማት ኢንስቲትዩት በቴክኖሎጂ ሽግግር፣ በአቅም ግንባታ እና በኢንቨስትመንት ማስፋፊያ የኢትዮጵያን የኢንዱስትሪ ጉዞ ያፋጥናል።",
        address: "4 ኪሎ፣ ንጉስ ጆርጅ 6ኛ ጎዳና፣ አዲስ አበባ፣ ኢትዮጵያ",
        email: "info@midi.gov.et",
        phone: "+251 11 123 4567",
        copyright: "የአምራች ኢንዱስትሪ ልማት ኢንስቲትዩት። መብቱ በህግ የተጠበቀ ነው።"
    };

    await prisma.content.upsert({
        where: { key: 'contact' },
        update: { value: JSON.stringify(contactContent) },
        create: { key: 'contact', value: JSON.stringify(contactContent) },
    });

    await prisma.content.upsert({
        where: { key: 'footer' },
        update: { value: JSON.stringify(footerContent) },
        create: { key: 'footer', value: JSON.stringify(footerContent) },
    });

    const sectorsContent = {
        title: "የስትራቴጂያዊ ዘርፎች",
        description: "የኢንዱስትሪ ልማት ዘርፎች"
    };

    await prisma.content.upsert({
        where: { key: 'sectors' },
        update: { value: JSON.stringify(sectorsContent) },
        create: { key: 'sectors', value: JSON.stringify(sectorsContent) },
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
