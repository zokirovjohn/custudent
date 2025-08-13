"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Award,
  Bell,
  Calendar,
  Download,
  Home,
  Menu,
  MessageSquare,
  PanelLeft,
  Plus,
  Search,
  Settings,
  Share2,
  Star,
  TrendingUp,
  Trophy,
  User,
  Users,
  X,
  BarChart3,
  CheckCircle,
  Medal,
  GraduationCap,
  CalendarIcon,
  ClipboardList,
  Eye,
  Upload,
  Edit,
  Lock,
  Camera,
  Send,
  ChevronLeft,
  ChevronRight,
  Filter,
  ArrowUpDown,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

// Yaqin tadbirlar ma'lumotlari
const upcomingEvents = [
  {
    id: 1,
    name: "IT Innovatsiyalar tanlov",
    description: "Zamonaviy texnologiyalar sohasidagi eng yaxshi loyihalar tanlovi",
    fullDescription:
      "Bu tanlov zamonaviy IT texnologiyalar sohasida innovatsion yechimlar yaratgan talabalar uchun mo'ljallangan. Ishtirokchilar o'zlarining loyihalarini taqdim etib, professional hakamlar hay'ati tomonidan baholanadi.",
    category: "Texnologiya",
    date: "2025-01-20",
    deadline: "2025-01-15",
    participants: 45,
    status: "active",
    prize: "1,000,000 so'm",
    requirements: [
      "IT fakulteti talabasi bo'lish",
      "Loyiha taqdimoti tayyorlash",
      "Texnik hujjatlar to'plami",
      "Demo versiya tayyorlash",
    ],
    stages: ["Ariza topshirish", "Dastlabki saralash", "Loyiha himoyasi", "Yakuniy tanlov"],
  },
  {
    id: 2,
    name: "Ijodiy yozuv musobaqasi",
    description: "Adabiy ijod va yozuv mahorati bo'yicha tanlov",
    fullDescription:
      "Talabalarning adabiy ijod qobiliyatini rivojlantirish va yozuv mahoratini oshirish maqsadida o'tkaziladigan musobaqa.",
    category: "Adabiyot",
    date: "2025-01-25",
    deadline: "2025-01-18",
    participants: 32,
    status: "active",
    prize: "500,000 so'm",
    requirements: [
      "Filologiya yoki Jurnalistika fakulteti talabasi",
      "Original asar yaratish",
      "Minimum 1000 so'z hajmi",
      "O'zbek tilida yozilgan bo'lishi",
    ],
    stages: ["Ariza va asar topshirish", "Ekspert baholash", "Ommaviy ovoz berish", "G'oliblarni e'lon qilish"],
  },
  {
    id: 3,
    name: "Startup Weekend",
    description: "48 soat ichida biznes g'oyani hayotga tatbiq etish",
    fullDescription:
      "Talabalar uchun intensiv startup yaratish dasturi. 48 soat davomida jamoalar biznes g'oyalarini real mahsulotga aylantiradi.",
    category: "Biznes",
    date: "2025-02-01",
    deadline: "2025-01-28",
    participants: 67,
    status: "active",
    prize: "2,000,000 so'm",
    requirements: [
      "Barcha fakultet talabalari qatnasha oladi",
      "Jamoa tarkibida 3-5 kishi",
      "Biznes reja tayyorlash",
      "Prototip yaratish",
    ],
    stages: ["G'oya taqdimoti", "Jamoa tuzish", "Mahsulot yaratish", "Final taqdimot"],
  },
  {
    id: 4,
    name: "Ekologiya loyihalari",
    description: "Atrof-muhitni muhofaza qilish bo'yicha innovatsion yechimlar",
    fullDescription: "Ekologik muammolarni hal qilish uchun innovatsion yechimlar ishlab chiqish bo'yicha tanlov.",
    category: "Ekologiya",
    date: "2025-02-10",
    deadline: "2025-02-05",
    participants: 28,
    status: "active",
    prize: "750,000 so'm",
    requirements: [
      "Ekologiya bilan bog'liq loyiha",
      "Amaliy tatbiq imkoniyati",
      "Ilmiy asoslash",
      "Moliyaviy hisob-kitob",
    ],
    stages: ["Loyiha taklifi", "Ilmiy ekspertiza", "Amaliy sinovlar", "Yakuniy baholash"],
  },
]

// Talabaning tanlovlari (kengaytirilgan)
const myCompetitions = [
  {
    id: 1,
    name: "Web dasturlash olimpiadasi",
    status: "completed",
    result: "1-o'rin",
    date: "2024-12-15",
    certificate: true,
    points: 100,
    description: "Web texnologiyalar bo'yicha olimpiada",
    participants: 156,
    category: "IT",
    prize: "500,000 so'm",
  },
  {
    id: 2,
    name: "Dizayn tanlov",
    status: "in_progress",
    result: "Kutilmoqda",
    date: "2025-01-10",
    certificate: false,
    points: 0,
    description: "Grafik dizayn bo'yicha ijodiy tanlov",
    participants: 89,
    category: "Dizayn",
    prize: "300,000 so'm",
  },
  {
    id: 3,
    name: "Matematik olimpiada",
    status: "applied",
    result: "Ariza topshirildi",
    date: "2025-01-30",
    certificate: false,
    points: 0,
    description: "Yuqori matematika bo'yicha olimpiada",
    participants: 234,
    category: "Matematika",
    prize: "750,000 so'm",
  },
  {
    id: 4,
    name: "Innovatsion loyihalar",
    status: "completed",
    result: "2-o'rin",
    date: "2024-11-20",
    certificate: true,
    points: 85,
    description: "Texnologik innovatsiyalar bo'yicha tanlov",
    participants: 67,
    category: "IT",
    prize: "400,000 so'm",
  },
  {
    id: 5,
    name: "Ijodiy yozuv",
    status: "completed",
    result: "3-o'rin",
    date: "2024-10-15",
    certificate: true,
    points: 70,
    description: "Adabiy ijod bo'yicha musobaqa",
    participants: 123,
    category: "Adabiyot",
    prize: "200,000 so'm",
  },
  {
    id: 6,
    name: "Startup tanlov",
    status: "completed",
    result: "1-o'rin",
    date: "2024-09-10",
    certificate: true,
    points: 95,
    description: "Biznes g'oyalar tanlovi",
    participants: 45,
    category: "Biznes",
    prize: "1,000,000 so'm",
  },
  {
    id: 7,
    name: "Robotika olimpiadasi",
    status: "completed",
    result: "2-o'rin",
    date: "2024-08-25",
    certificate: true,
    points: 80,
    description: "Robotika va avtomatlashtirish",
    participants: 78,
    category: "IT",
    prize: "600,000 so'm",
  },
  {
    id: 8,
    name: "Ekologiya loyihalari",
    status: "completed",
    result: "1-o'rin",
    date: "2024-07-30",
    certificate: true,
    points: 90,
    description: "Atrof-muhit muhofazasi loyihalari",
    participants: 56,
    category: "Ekologiya",
    prize: "500,000 so'm",
  },
]

// Natijalar ma'lumotlari (kengaytirilgan)
const results = [
  {
    id: 1,
    competition: "Web dasturlash olimpiadasi",
    date: "2024-12-15",
    participants: 156,
    category: "IT",
    winners: [
      { name: "Aliyev Temur", faculty: "IT", course: 3, points: 98, prize: "500,000 so'm" },
      { name: "Karimova Nilufar", faculty: "IT", course: 2, points: 95, prize: "300,000 so'm" },
      { name: "Toshmatov Bekzod", faculty: "IT", course: 4, points: 92, prize: "200,000 so'm" },
    ],
    totalParticipants: 156,
    description: "Web texnologiyalar bo'yicha eng katta olimpiada",
  },
  {
    id: 2,
    competition: "Ijodiy yozuv musobaqasi",
    date: "2024-12-10",
    participants: 89,
    category: "Adabiyot",
    winners: [
      { name: "Rahimova Madina", faculty: "Filologiya", course: 2, points: 96, prize: "400,000 so'm" },
      { name: "Qodirov Jasur", faculty: "Jurnalistika", course: 3, points: 94, prize: "250,000 so'm" },
      { name: "Nazarova Gulnoza", faculty: "Filologiya", course: 1, points: 91, prize: "150,000 so'm" },
    ],
    totalParticipants: 89,
    description: "Adabiy ijod va yozuv mahorati bo'yicha tanlov",
  },
  {
    id: 3,
    competition: "Startup Weekend",
    date: "2024-11-25",
    participants: 67,
    category: "Biznes",
    winners: [
      { name: "Aliyev Temur", faculty: "IT", course: 3, points: 95, prize: "1,000,000 so'm" },
      { name: "Yusupova Dilfuza", faculty: "Iqtisod", course: 4, points: 92, prize: "600,000 so'm" },
      { name: "Ismoilov Otabek", faculty: "Biznes", course: 2, points: 88, prize: "400,000 so'm" },
    ],
    totalParticipants: 67,
    description: "48 soatlik intensiv biznes loyiha yaratish",
  },
  {
    id: 4,
    competition: "Robotika olimpiadasi",
    date: "2024-08-25",
    participants: 78,
    category: "IT",
    winners: [
      { name: "Toshmatov Bekzod", faculty: "IT", course: 4, points: 97, prize: "600,000 so'm" },
      { name: "Aliyev Temur", faculty: "IT", course: 3, points: 94, prize: "400,000 so'm" },
      { name: "Karimova Nilufar", faculty: "IT", course: 2, points: 90, prize: "250,000 so'm" },
    ],
    totalParticipants: 78,
    description: "Robotika va avtomatlashtirish texnologiyalari",
  },
  {
    id: 5,
    competition: "Ekologiya loyihalari",
    date: "2024-07-30",
    participants: 56,
    category: "Ekologiya",
    winners: [
      { name: "Aliyev Temur", faculty: "IT", course: 3, points: 96, prize: "500,000 so'm" },
      { name: "Nazarova Gulnoza", faculty: "Biologiya", course: 3, points: 93, prize: "300,000 so'm" },
      { name: "Rahimova Madina", faculty: "Kimyo", course: 2, points: 89, prize: "200,000 so'm" },
    ],
    totalParticipants: 56,
    description: "Atrof-muhit muhofazasi innovatsion loyihalari",
  },
]

// Reyting ma'lumotlari (kengaytirilgan)
const studentRanking = [
  {
    rank: 1,
    name: "Aliyev Temur",
    faculty: "IT",
    course: 3,
    points: 2450,
    competitions: 8,
    wonCompetitions: 4,
    certificates: 6,
    totalPrize: "3,100,000 so'm",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    rank: 2,
    name: "Karimova Nilufar",
    faculty: "IT",
    course: 2,
    points: 2380,
    competitions: 7,
    wonCompetitions: 3,
    certificates: 5,
    totalPrize: "2,200,000 so'm",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    rank: 3,
    name: "Toshmatov Bekzod",
    faculty: "IT",
    course: 4,
    points: 2290,
    competitions: 6,
    wonCompetitions: 2,
    certificates: 4,
    totalPrize: "1,800,000 so'm",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    rank: 4,
    name: "Rahimova Madina",
    faculty: "Filologiya",
    course: 2,
    points: 2180,
    competitions: 5,
    wonCompetitions: 2,
    certificates: 3,
    totalPrize: "1,200,000 so'm",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    rank: 5,
    name: "Qodirov Jasur",
    faculty: "Jurnalistika",
    course: 3,
    points: 2050,
    competitions: 4,
    wonCompetitions: 1,
    certificates: 2,
    totalPrize: "800,000 so'm",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    rank: 6,
    name: "Nazarova Gulnoza",
    faculty: "Filologiya",
    course: 1,
    points: 1980,
    competitions: 4,
    wonCompetitions: 1,
    certificates: 2,
    totalPrize: "650,000 so'm",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    rank: 7,
    name: "Ismoilov Otabek",
    faculty: "Iqtisod",
    course: 2,
    points: 1890,
    competitions: 3,
    wonCompetitions: 1,
    certificates: 1,
    totalPrize: "400,000 so'm",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    rank: 8,
    name: "Yusupova Dilfuza",
    faculty: "Tibbiyot",
    course: 3,
    points: 1820,
    competitions: 3,
    wonCompetitions: 1,
    certificates: 1,
    totalPrize: "600,000 so'm",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    rank: 9,
    name: "Abdullayev Sardor",
    faculty: "Iqtisod",
    course: 4,
    points: 1750,
    competitions: 3,
    wonCompetitions: 0,
    certificates: 0,
    totalPrize: "0 so'm",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    rank: 10,
    name: "Tursunova Malika",
    faculty: "Pedagogika",
    course: 2,
    points: 1680,
    competitions: 2,
    wonCompetitions: 0,
    certificates: 0,
    totalPrize: "0 so'm",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

// Kalendar tadbirlari (kengaytirilgan)
const calendarEvents = [
  {
    id: 1,
    date: "2025-01-15",
    title: "IT tanlov arizalari tugashi",
    type: "deadline",
    time: "23:59",
    description: "IT Innovatsiyalar tanlov uchun ariza topshirish muddati tugaydi",
    location: "Online",
    organizer: "IT fakulteti",
  },
  {
    id: 2,
    date: "2025-01-18",
    title: "Ijodiy yozuv arizalari tugashi",
    type: "deadline",
    time: "18:00",
    description: "Ijodiy yozuv musobaqasi uchun asar topshirish muddati",
    location: "Online",
    organizer: "Filologiya fakulteti",
  },
  {
    id: 3,
    date: "2025-01-20",
    title: "IT Innovatsiyalar tanlov",
    type: "event",
    time: "10:00",
    description: "IT sohasidagi eng yaxshi loyihalar tanlovi",
    location: "Asosiy bino, 301-auditoriya",
    organizer: "IT fakulteti",
  },
  {
    id: 4,
    date: "2025-01-22",
    title: "Talabalar anjumani yig'ilishi",
    type: "meeting",
    time: "14:00",
    description: "Oylik talabalar anjumani yig'ilishi",
    location: "Katta zal",
    organizer: "Talabalar anjumani",
  },
  {
    id: 5,
    date: "2025-01-25",
    title: "Ijodiy yozuv musobaqasi",
    type: "event",
    time: "15:00",
    description: "Adabiy ijod va yozuv mahorati bo'yicha tanlov",
    location: "Kutubxona zali",
    organizer: "Filologiya fakulteti",
  },
  {
    id: 6,
    date: "2025-01-28",
    title: "Startup Weekend arizalari tugashi",
    type: "deadline",
    time: "20:00",
    description: "Startup Weekend uchun ro'yxatdan o'tish tugaydi",
    location: "Online",
    organizer: "Biznes inkubator",
  },
  {
    id: 7,
    date: "2025-02-01",
    title: "Startup Weekend",
    type: "event",
    time: "09:00",
    description: "48 soatlik intensiv startup yaratish dasturi",
    location: "Innovatsiya markazi",
    organizer: "Biznes inkubator",
  },
  {
    id: 8,
    date: "2025-02-05",
    title: "Ekologiya loyihalari arizalari tugashi",
    type: "deadline",
    time: "17:00",
    description: "Ekologik loyihalar tanlovi uchun ariza topshirish muddati",
    location: "Online",
    organizer: "Ekologiya markazi",
  },
  {
    id: 9,
    date: "2025-02-10",
    title: "Ekologiya loyihalari tanlov",
    type: "event",
    time: "11:00",
    description: "Atrof-muhit muhofazasi bo'yicha loyihalar tanlovi",
    location: "Ekologiya laboratoriyasi",
    organizer: "Ekologiya markazi",
  },
  {
    id: 10,
    date: "2025-02-14",
    title: "Sevishganlar kuni tadbirlari",
    type: "celebration",
    time: "18:00",
    description: "Talabalar uchun maxsus tadbir",
    location: "Madaniyat saroyi",
    organizer: "Madaniy-ma'rifiy bo'lim",
  },
]

// So'rovnomalar
const surveys = [
  {
    id: 1,
    title: "Ta'lim sifatini baholash",
    description: "Joriy semestr bo'yicha ta'lim jarayonini baholang",
    deadline: "2025-01-25",
    completed: false,
    questions: [
      {
        id: 1,
        type: "radio",
        question: "Darslar sifatini qanday baholaysiz?",
        options: ["A'lo", "Yaxshi", "Qoniqarli", "Qoniqarsiz"],
      },
      {
        id: 2,
        type: "radio",
        question: "O'qituvchilarning mahorati darajasi?",
        options: ["Juda yuqori", "Yuqori", "O'rtacha", "Past"],
      },
      {
        id: 3,
        type: "textarea",
        question: "Ta'lim jarayonini yaxshilash bo'yicha takliflaringiz:",
      },
      {
        id: 4,
        type: "checkbox",
        question: "Qaysi fanlar bo'yicha qo'shimcha darslar kerak?",
        options: ["Matematika", "Fizika", "Dasturlash", "Ingliz tili", "Boshqa"],
      },
    ],
  },
  {
    id: 2,
    title: "Talabalar turmush sharoiti",
    description: "Yotoqxona va ovqatlanish xizmatlari haqida fikringiz",
    deadline: "2025-01-30",
    completed: true,
    questions: [],
  },
  {
    id: 3,
    title: "Karyera rejalari",
    description: "Bitiruvchilar uchun karyera yo'nalishlari so'rovi",
    deadline: "2025-02-05",
    completed: false,
    questions: [
      {
        id: 1,
        type: "select",
        question: "Qaysi sohada ishlashni rejalashtirmoqdasiz?",
        options: ["IT", "Ta'lim", "Biznes", "Davlat xizmati", "Boshqa"],
      },
      {
        id: 2,
        type: "radio",
        question: "Bitirganingizdan keyin darhol ishlashni xohlaysizmi?",
        options: ["Ha", "Yo'q, avval o'qishni davom ettiraman"],
      },
    ],
  },
]

// Sidebar menyusi
const sidebarItems = [
  {
    title: "Asosiy",
    icon: <Home />,
    key: "asosiy",
    isActive: true,
  },
  {
    title: "Shaxsiy kabinet",
    icon: <User />,
    key: "shaxsiy_kabinet",
  },
  {
    title: "Mening tanlovlarim",
    icon: <Trophy />,
    key: "mening_tanlovlarim",
    badge: "3",
  },
  {
    title: "Natijalar",
    icon: <Award />,
    key: "natijalar",
  },
  {
    title: "So'rovnomalar",
    icon: <ClipboardList />,
    key: "sorovnomalar",
    badge: "2",
  },
  {
    title: "Reyting",
    icon: <BarChart3 />,
    key: "reyting",
  },
  {
    title: "Kalendar tadbirlar",
    icon: <CalendarIcon />,
    key: "kalendar_tadbirlar",
  },
]

// Interaktiv anatomiya ma'lumotlari
const anatomyData = {
  brain: {
    title: "Miya - Bilim markazi",
    description:
      "Miya insonning eng murakkab organi bo'lib, barcha kognitiv jarayonlarni boshqaradi. Ta'lim jarayonida miya yangi ma'lumotlarni qabul qiladi, qayta ishlaydi va xotirada saqlaydi.",
    facts: [
      "Miya 86 milliard neyrondan iborat",
      "Kuniga 20% energiya sarflaydi",
      "O'qish paytida yangi neyron aloqalari hosil bo'ladi",
      "Xotira saqlash qobiliyati cheksiz",
    ],
  },
  heart: {
    title: "Yurak - Hayot pompasi",
    description:
      "Yurak barcha organlarga qon va kislorod yetkazib beradi. Jismoniy faollik va sport yurak sog'ligini mustahkamlaydi, ta'lim samaradorligini oshiradi.",
    facts: [
      "Kuniga 100,000 marta uradi",
      "7,000 litr qon pompalaydi",
      "Sport yurak kuchini oshiradi",
      "Stress yurak ritmini tezlashtiradi",
    ],
  },
  muscles: {
    title: "Mushaklar - Kuch manbai",
    description:
      "Mushaklar harakatni ta'minlaydi va tanani qo'llab-quvvatlaydi. Muntazam jismoniy mashqlar mushak kuchini oshiradi va umumiy salomatlikni yaxshilaydi.",
    facts: [
      "600 dan ortiq mushak mavjud",
      "Eng kuchli mushak - jag' mushagi",
      "Mashq bilan mushaklar kuchayadi",
      "Protein mushak o'sishi uchun zarur",
    ],
  },
}

export function UniverActive() {
  const [notifications, setNotifications] = useState(3)
  const [activeTab, setActiveTab] = useState("asosiy")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Modal states
  const [showEventDetails, setShowEventDetails] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [showSurveyForm, setShowSurveyForm] = useState(false)
  const [selectedSurvey, setSelectedSurvey] = useState(null)
  const [showCompetitionDetails, setShowCompetitionDetails] = useState(false)
  const [selectedCompetition, setSelectedCompetition] = useState(null)
  const [showResultDetails, setShowResultDetails] = useState(false)
  const [selectedResult, setSelectedResult] = useState(null)
  const [showCalendarEventDetails, setShowCalendarEventDetails] = useState(false)
  const [selectedCalendarEvent, setSelectedCalendarEvent] = useState(null)

  // Anatomy states
  const [activeAnatomyZone, setActiveAnatomyZone] = useState(null)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [videoMuted, setVideoMuted] = useState(false)

  // Video refs
  const brainVideoRef = useRef(null)
  const heartVideoRef = useRef(null)
  const musclesVideoRef = useRef(null)

  // Calendar states
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 0)) // January 2025
  const [selectedDate, setSelectedDate] = useState(null)

  // Form states
  const [applicationData, setApplicationData] = useState({
    fullName: "Aliyev Temur",
    studentId: "2021001234",
    faculty: "IT",
    course: "3",
    group: "IT-21-01",
    phone: "+998 90 123 45 67",
    email: "temur.aliyev@student.uz",
    projectTitle: "",
    projectDescription: "",
    teamMembers: "",
    motivation: "",
  })

  const [surveyAnswers, setSurveyAnswers] = useState({})
  const [profileData, setProfileData] = useState({
    firstName: "Temur",
    lastName: "Aliyev",
    middleName: "Sardor o'g'li",
    birthDate: "2002-05-15",
    phone: "+998 90 123 45 67",
    email: "temur.aliyev@student.uz",
    address: "Toshkent shahar, Yunusobod tumani",
  })

  // Statistics calculations
  const myStats = {
    totalCompetitions: myCompetitions.length,
    wonCompetitions: myCompetitions.filter(
      (c) =>
        c.status === "completed" &&
        (c.result.includes("1-o'rin") || c.result.includes("2-o'rin") || c.result.includes("3-o'rin")),
    ).length,
    totalPoints: myCompetitions.reduce((sum, c) => sum + c.points, 0),
    certificates: myCompetitions.filter((c) => c.certificate).length,
    pointsBreakdown: myCompetitions
      .filter((c) => c.points > 0)
      .map((c) => ({
        name: c.name,
        points: c.points,
        result: c.result,
        date: c.date,
      })),
  }

  // Anatomy handlers
  const handleAnatomyZoneClick = (zone) => {
    if (activeAnatomyZone === zone && isVideoPlaying) {
      // If same zone is clicked and video is playing, pause it
      const videoRef = zone === "brain" ? brainVideoRef : zone === "heart" ? heartVideoRef : musclesVideoRef
      if (videoRef.current) {
        videoRef.current.pause()
        setIsVideoPlaying(false)
      }
      return
    }

    setActiveAnatomyZone(zone)
    setIsVideoPlaying(true)

    // Play the corresponding video
    setTimeout(() => {
      const videoRef = zone === "brain" ? brainVideoRef : zone === "heart" ? heartVideoRef : musclesVideoRef
      if (videoRef.current) {
        videoRef.current.currentTime = 0
        videoRef.current.play()
      }
    }, 300)
  }

  const handleVideoEnd = () => {
    setIsVideoPlaying(false)
    setTimeout(() => {
      setActiveAnatomyZone(null)
    }, 500)
  }

  const toggleVideoMute = () => {
    const videoRef =
      activeAnatomyZone === "brain" ? brainVideoRef : activeAnatomyZone === "heart" ? heartVideoRef : musclesVideoRef
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setVideoMuted(!videoMuted)
    }
  }

  // Event handlers
  const handleViewEventDetails = (event) => {
    setSelectedEvent(event)
    setShowEventDetails(true)
  }

  const handleApplyToEvent = (event) => {
    setSelectedEvent(event)
    setShowApplicationForm(true)
    setShowEventDetails(false)
  }

  const handleSubmitApplication = () => {
    setTimeout(() => {
      alert("Ariza muvaffaqiyatli topshirildi!")
      setShowApplicationForm(false)
      setApplicationData({
        ...applicationData,
        projectTitle: "",
        projectDescription: "",
        teamMembers: "",
        motivation: "",
      })
    }, 1000)
  }

  const handleStartSurvey = (survey) => {
    setSelectedSurvey(survey)
    setShowSurveyForm(true)
    setSurveyAnswers({})
  }

  const handleSubmitSurvey = () => {
    setTimeout(() => {
      alert("So'rovnoma muvaffaqiyatli topshirildi!")
      setShowSurveyForm(false)
    }, 1000)
  }

  const handleViewCompetitionDetails = (competition) => {
    setSelectedCompetition(competition)
    setShowCompetitionDetails(true)
  }

  const handleViewResultDetails = (result) => {
    setSelectedResult(result)
    setShowResultDetails(true)
  }

  const handleViewCalendarEventDetails = (event) => {
    setSelectedCalendarEvent(event)
    setShowCalendarEventDetails(true)
  }

  const handleDownloadCertificate = (competitionName) => {
    alert(`${competitionName} uchun sertifikat yuklab olinmoqda...`)
  }

  const handleSaveProfile = () => {
    setTimeout(() => {
      alert("Ma'lumotlar muvaffaqiyatli saqlandi!")
    }, 1000)
  }

  const handleChangePassword = () => {
    alert("Parol o'zgartirish sahifasiga yo'naltirilmoqda...")
  }

  const handleUploadPhoto = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = "image/*"
    input.onchange = (e) => {
      const file = e.target.files[0]
      if (file) {
        alert("Rasm muvaffaqiyatli yuklandi!")
      }
    }
    input.click()
  }

  const handleSetReminder = (eventTitle) => {
    alert(`"${eventTitle}" uchun eslatma o'rnatildi!`)
  }

  const handleShareEvent = (eventName) => {
    if (navigator.share) {
      navigator.share({
        title: eventName,
        text: `${eventName} tanlovida qatnashing!`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert("Havola nusxalandi!")
    }
  }

  // Calendar functions
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const formatDate = (date) => {
    return date.toLocaleDateString("uz-UZ", { year: "numeric", month: "long" })
  }

  const getEventsForDate = (date) => {
    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    return calendarEvents.filter((event) => event.date === dateStr)
  }

  const navigateMonth = (direction) => {
    setCurrentMonth((prev) => {
      const newDate = new Date(prev)
      newDate.setMonth(prev.getMonth() + direction)
      return newDate
    })
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animatsiyali gradient fon */}
      <motion.div
        className="absolute inset-0 -z-10 opacity-20"
        animate={{
          background: [
            "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.5) 0%, rgba(147, 51, 234, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 30% 70%, rgba(16, 185, 129, 0.5) 0%, rgba(59, 130, 246, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 70% 30%, rgba(245, 158, 11, 0.5) 0%, rgba(16, 185, 129, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.5) 0%, rgba(147, 51, 234, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
          ],
        }}
        transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      {/* Mobil menyu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar - Mobil */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform bg-background transition-transform duration-300 ease-in-out md:hidden",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col border-r">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="flex aspect-square size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                <GraduationCap className="size-5" />
              </div>
              <div>
                <h2 className="font-semibold">CU Student activities</h2>
                <p className="text-xs text-muted-foreground">Talabalar platformasi</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="px-3 py-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Qidirish..." className="w-full rounded-2xl bg-muted pl-9 pr-4 py-2" />
            </div>
          </div>

          <ScrollArea className="flex-1 px-3 py-2">
            <div className="space-y-1">
              {sidebarItems.map((item) => (
                <button
                  key={item.key}
                  className={cn(
                    "flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium",
                    activeTab === item.key ? "bg-primary/10 text-primary" : "hover:bg-muted",
                  )}
                  onClick={() => {
                    setActiveTab(item.key)
                    setMobileMenuOpen(false)
                  }}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.title}</span>
                  </div>
                  {item.badge && (
                    <Badge variant="outline" className="ml-auto rounded-full px-2 py-0.5 text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </ScrollArea>

          <div className="border-t p-3">
            <div className="space-y-1">
              <button className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium hover:bg-muted">
                <Settings className="h-5 w-5" />
                <span>Sozlamalar</span>
              </button>
              <button className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium hover:bg-muted">
                <div className="flex items-center gap-3">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Talaba" />
                    <AvatarFallback>AT</AvatarFallback>
                  </Avatar>
                  <span>Aliyev Temur</span>
                </div>
                <Badge variant="outline" className="ml-auto">
                  Log-out
                </Badge>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar - Desktop */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden w-64 transform border-r bg-background transition-transform duration-300 ease-in-out md:block",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex aspect-square size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                <GraduationCap className="size-5" />
              </div>
              <div>
                <h2 className="font-semibold">CU Student</h2>
                <p className="text-xs text-muted-foreground">Talabalar platformasi</p>
              </div>
            </div>
          </div>

          <div className="px-3 py-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Qidirish..." className="w-full rounded-2xl bg-muted pl-9 pr-4 py-2" />
            </div>
          </div>

          <ScrollArea className="flex-1 px-3 py-2">
            <div className="space-y-1">
              {sidebarItems.map((item) => (
                <button
                  key={item.key}
                  className={cn(
                    "flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium",
                    activeTab === item.key ? "bg-primary/10 text-primary" : "hover:bg-muted",
                  )}
                  onClick={() => setActiveTab(item.key)}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.title}</span>
                  </div>
                  {item.badge && (
                    <Badge variant="outline" className="ml-auto rounded-full px-2 py-0.5 text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </ScrollArea>

          <div className="border-t p-3">
            <div className="space-y-1">
              <button className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium hover:bg-muted">
                <Settings className="h-5 w-5" />
                <span>Sozlamalar</span>
              </button>
              <button className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium hover:bg-muted">
                <div className="flex items-center gap-3">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Talaba" />
                    <AvatarFallback>AT</AvatarFallback>
                  </Avatar>
                  <span>Aliyev Temur</span>
                </div>
                <Badge variant="outline" className="ml-auto">
                  3-kurs
                </Badge>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Asosiy kontent */}
      <div className={cn("min-h-screen transition-all duration-300 ease-in-out", sidebarOpen ? "md:pl-64" : "md:pl-0")}>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden md:flex" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <PanelLeft className="h-5 w-5" />
          </Button>
          <div className="flex flex-1 items-center justify-between">
            <h1 className="text-xl font-semibold">CU Student Dashboard</h1>
            <div className="flex items-center gap-3">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-2xl">
                      <MessageSquare className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Xabarlar</TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-2xl relative">
                      <Bell className="h-5 w-5" />
                      {notifications > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                          {notifications}
                        </span>
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Bildirishnomalar</TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <Avatar className="h-9 w-9 border-2 border-primary">
                <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Talaba" />
                <AvatarFallback>AT</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {/* Asosiy sahifa */}
              {activeTab === "asosiy" && (
                <div className="space-y-8">
                  {/* Xush kelibsiz banner */}
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-8 text-white"
                    >
                      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-4">
                          <Badge className="bg-white/20 text-white hover:bg-white/30 rounded-xl">Faol talaba</Badge>
                          <h2 className="text-3xl font-bold">Xush kelibsiz, Aliyev Temur!</h2>
                          <p className="max-w-[600px] text-white/80">
                            UniverActive platformasida faoliyatingizni kuzatib boring va yangi imkoniyatlardan
                            foydalaning.
                          </p>
                          <div className="flex flex-wrap gap-3">
                            <Button
                              className="rounded-2xl bg-white text-indigo-700 hover:bg-white/90"
                              onClick={() => setActiveTab("mening_tanlovlarim")}
                            >
                              Yangi tanlovlar
                            </Button>
                            <Button
                              variant="outline"
                              className="rounded-2xl bg-transparent border-white text-white hover:bg-white/10"
                              onClick={() => setActiveTab("natijalar")}
                            >
                              Mening natijalarim
                            </Button>
                          </div>
                        </div>
                        <div className="hidden lg:block">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 50, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                            className="relative h-40 w-40"
                          >
                            <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-md" />
                            <div className="absolute inset-4 rounded-full bg-white/20" />
                            <div className="absolute inset-8 rounded-full bg-white/30" />
                            <div className="absolute inset-12 rounded-full bg-white/40" />
                            <div className="absolute inset-16 rounded-full bg-white/50" />
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  </section>

                  {/* Statistika kartalari */}
                  <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                      <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300 cursor-pointer">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <Trophy className="h-8 w-8 text-amber-500" />
                            <Badge variant="outline" className="rounded-xl">
                              Jami
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{myStats.totalCompetitions}</div>
                          <p className="text-sm text-muted-foreground">Qatnashgan tanlovlar</p>
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                      <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300 cursor-pointer">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <Medal className="h-8 w-8 text-green-500" />
                            <Badge variant="outline" className="rounded-xl">
                              G'olib
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{myStats.wonCompetitions}</div>
                          <p className="text-sm text-muted-foreground">G'olib bo'lgan tanlovlar</p>
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                      <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300 cursor-pointer">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <Star className="h-8 w-8 text-blue-500" />
                            <Badge variant="outline" className="rounded-xl">
                              Ball
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{myStats.totalPoints}</div>
                          <p className="text-sm text-muted-foreground">Faollik ballari</p>
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                      <Card
                        className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300 cursor-pointer"
                        onClick={() => setActiveTab("reyting")}
                      >
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <TrendingUp className="h-8 w-8 text-purple-500" />
                            <Badge variant="outline" className="rounded-xl">
                              O'rin
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">1</div>
                          <p className="text-sm text-muted-foreground">Fakultet reytingida</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </section>

                  {/* Balllar taqsimoti */}
                  <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Faollik ballari taqsimoti</h2>
                    <Card className="rounded-3xl border-2">
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          {myStats.pointsBreakdown.map((item, index) => (
                            <div key={index} className="flex items-center justify-between p-3 rounded-2xl bg-muted/50">
                              <div className="flex-1">
                                <h4 className="font-semibold">{item.name}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {item.result} • {item.date}
                                </p>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-primary">+{item.points}</div>
                                <p className="text-xs text-muted-foreground">ball</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </section>

                  {/* Yaqin tadbirlar */}
                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-semibold">Yaqin tadbirlar</h2>
                      <Button
                        variant="ghost"
                        className="rounded-2xl"
                        onClick={() => setActiveTab("mening_tanlovlarim")}
                      >
                        Barchasini ko'rish
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {upcomingEvents.slice(0, 4).map((event) => (
                        <motion.div key={event.id} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                          <Card className="rounded-3xl border hover:border-primary/50 transition-all duration-300">
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h3 className="font-semibold">{event.name}</h3>
                                  <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                                  <div className="flex items-center gap-4 mt-3 text-sm">
                                    <div className="flex items-center gap-1">
                                      <Calendar className="h-4 w-4 text-blue-500" />
                                      {event.date}
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Users className="h-4 w-4 text-green-500" />
                                      {event.participants} ishtirokchi
                                    </div>
                                  </div>
                                </div>
                                <Badge className="rounded-xl bg-amber-500">{event.prize}</Badge>
                              </div>
                              <div className="flex gap-2 mt-4">
                                <Button size="sm" className="rounded-2xl" onClick={() => handleApplyToEvent(event)}>
                                  Ariza berish
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="rounded-2xl bg-transparent"
                                  onClick={() => handleViewEventDetails(event)}
                                >
                                  Batafsil
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* Shaxsiy kabinet */}
              {activeTab === "shaxsiy_kabinet" && (
                <div className="space-y-8 ">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-8 text-white"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-bold">Shaxsiy kabinet</h2>
                          <p className="max-w-[600px] text-white/80">
                            Shaxsiy ma'lumotlaringizni boshqaring va profilingizni yangilang.
                          </p>
                        </div>
                        <Button
                          className="w-fit rounded-2xl bg-white text-emerald-700 hover:bg-white/90"
                          onClick={() => alert("Tahrirlash rejimi yoqildi")}
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          Tahrirlash
                        </Button>
                      </div>
                    </motion.div>
                  </section>

                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 bg-transparent">
                    {/* Profil rasmi va asosiy ma'lumotlar */}
                    <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300 bg-transparent">
                      <CardHeader className="text-center">
                        <div className="flex justify-center mb-4">
                          <div className="relative">
                            <Avatar className="h-24 w-24 border-4 border-primary">
                              <AvatarImage src="/placeholder.svg?height=96&width=96" alt="Profil rasmi" />
                              <AvatarFallback className="text-2xl">AT</AvatarFallback>
                            </Avatar>
                            <Button
                              size="icon"
                              className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full"
                              onClick={handleUploadPhoto}
                            >
                              <Camera className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <CardTitle>Aliyev Temur</CardTitle>
                        <CardDescription>IT fakulteti, 3-kurs</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Guruh</p>
                            <p className="font-medium">IT-21-01</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Talaba ID</p>
                            <p className="font-medium">2021001234</p>
                          </div>
                        </div>
                        <Button className="w-full rounded-2xl" onClick={handleUploadPhoto}>
                          <Upload className="mr-2 h-4 w-4" />
                          Rasm yuklash
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Shaxsiy ma'lumotlar */}
                    <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300 lg:col-span-2 bg-transparent">
                      <CardHeader>
                        <CardTitle>Shaxsiy ma'lumotlar</CardTitle>
                        <CardDescription>Shaxsiy ma'lumotlaringizni yangilang</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="firstName">Ism</Label>
                            <Input
                              id="firstName"
                              value={profileData.firstName}
                              onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                              className="rounded-2xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName">Familiya</Label>
                            <Input
                              id="lastName"
                              value={profileData.lastName}
                              onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                              className="rounded-2xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="middleName">Otasining ismi</Label>
                            <Input
                              id="middleName"
                              value={profileData.middleName}
                              onChange={(e) => setProfileData({ ...profileData, middleName: e.target.value })}
                              className="rounded-2xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="birthDate">Tug'ilgan sana</Label>
                            <Input
                              id="birthDate"
                              type="date"
                              value={profileData.birthDate}
                              onChange={(e) => setProfileData({ ...profileData, birthDate: e.target.value })}
                              className="rounded-2xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Telefon raqam</Label>
                            <Input
                              id="phone"
                              value={profileData.phone}
                              onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                              className="rounded-2xl"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              value={profileData.email}
                              onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                              className="rounded-2xl"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="address">Manzil</Label>
                          <Input
                            id="address"
                            value={profileData.address}
                            onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                            className="rounded-2xl"
                          />
                        </div>
                        <div className="flex gap-3">
                          <Button className="rounded-2xl" onClick={handleSaveProfile}>
                            Ma'lumotlarni saqlash
                          </Button>
                          <Button
                            variant="outline"
                            className="rounded-2xl bg-transparent"
                            onClick={handleChangePassword}
                          >
                            <Lock className="mr-2 h-4 w-4" />
                            Parolni o'zgartirish
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Akademik ma'lumotlar */}
                  <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300 bg-transparent">
                    <CardHeader>
                      <CardTitle>Akademik ma'lumotlar</CardTitle>
                      <CardDescription>Ta'lim jarayoni bo'yicha ma'lumotlar</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Fakultet</p>
                            <p className="font-medium">Axborot texnologiyalari</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Yo'nalish</p>
                            <p className="font-medium">Dasturiy injiniring</p>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Kurs</p>
                            <p className="font-medium">3-kurs</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Guruh</p>
                            <p className="font-medium">IT-21-01</p>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-muted-foreground">O'qish shakli</p>
                            <p className="font-medium">Kunduzgi</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Kirgan yili</p>
                            <p className="font-medium">2021</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Interaktiv anatomiya bo'limi */}
                  <Card className="rounded-3xl transition-all duration-300 overflow-hidden relative">
                    {/* Background video */}
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    >
                      <source src="/human_bg.mp4" type="video/mp4" />
                    </video>
                    <CardContent className="p-0 relative z-10">
                      <div className="relative w-full max-w-10xl mx-auto">
                        <AnimatePresence mode="wait">
                          {activeAnatomyZone && isVideoPlaying ? (
                            <motion.div
                              key={`video-${activeAnatomyZone}`}
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.8, opacity: 0 }}
                              transition={{ duration: 0.5, ease: "easeInOut" }}
                              className="relative aspect-video rounded-2xl overflow-hidden bg-black"
                            >
                              {/* Brain Video */}
                              {activeAnatomyZone === "brain" && (
                                <video
                                  ref={brainVideoRef}
                                  className="w-full h-full object-cover"
                                  onEnded={handleVideoEnd}
                                  muted={videoMuted}
                                  playsInline
                                  autoPlay
                                >
                                  <source src="/video1.mp4" type="video/mp4" />
                                  Video yuklanmadi
                                </video>
                              )}

                              {/* Heart Video */}
                              {activeAnatomyZone === "heart" && (
                                <video
                                  ref={heartVideoRef}
                                  className="w-full h-full object-cover"
                                  onEnded={handleVideoEnd}
                                  muted={videoMuted}
                                  playsInline
                                  autoPlay
                                >
                                  <source src="/video2.mp4" type="video/mp4" />
                                  Video yuklanmadi
                                </video>
                              )}

                              {/* Muscles Video */}
                              {activeAnatomyZone === "muscles" && (
                                <video
                                  ref={musclesVideoRef}
                                  className="w-full h-full object-cover"
                                  onEnded={handleVideoEnd}
                                  muted={videoMuted}
                                  playsInline
                                  autoPlay
                                >
                                  <source src="/video3.mp4" type="video/mp4" />
                                  Video yuklanmadi
                                </video>
                              )}

                              {/* Video Controls */}
                              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Button
                                    size="sm"
                                    variant="secondary"
                                    className="rounded-full bg-black/50 hover:bg-black/70 text-white border-0"
                                    onClick={() => handleAnatomyZoneClick(activeAnatomyZone)}
                                  >
                                    {isVideoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="secondary"
                                    className="rounded-full bg-black/50 hover:bg-black/70 text-white border-0"
                                    onClick={toggleVideoMute}
                                  >
                                    {videoMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                                  </Button>
                                </div>
                                <Button
                                  size="sm"
                                  variant="secondary"
                                  className="rounded-full bg-black/50 hover:bg-black/70 text-white border-0"
                                  onClick={() => {
                                    setIsVideoPlaying(false)
                                    setActiveAnatomyZone(null)
                                  }}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>

                              {/* Ma'lumot paneli */}
                              <motion.div
                                initial={{ y: 100, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.5 }}
                                className="absolute bottom-16 left-4 right-4 bg-black/80 backdrop-blur-md rounded-2xl p-4 text-white"
                              >
                                <h3 className="text-lg font-bold mb-2">{anatomyData[activeAnatomyZone]?.title}</h3>
                                <p className="text-sm mb-3 opacity-90">{anatomyData[activeAnatomyZone]?.description}</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                                  {anatomyData[activeAnatomyZone]?.facts.map((fact, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                      <div className="w-1 h-1 bg-white rounded-full" />
                                      <span>{fact}</span>
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="anatomy-image"
                              initial={{ scale: 1.1, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 1.1, opacity: 0 }}
                              transition={{ duration: 0.5, ease: "easeInOut" }}
                              className="relative aspect-video"
                            >

                              
                              {/* Anatomiya rasmi */}
                              <img
                                src="/human3d2.png?height=600&width=600"
                                alt="Interaktiv anatomiya diagrammasi"
                                className="w-full h-full object-cover rounded-2xl rotate-animation"
                              />

                              {/* Interaktiv zonalar */}
                              {/* Miya zonasi */}
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleAnatomyZoneClick("brain")}
                                className="absolute top-[4%] left-[44%] w-36 h-36 rounded-full bg-blue-500/20 hover:bg-blue-500/40 border-2 border-blue-500 transition-all duration-300 flex items-center justify-center group"
                              >
                                <div className="w-10 h-10 bg-transparent rounded-full group-hover:scale-110 transition-transform duration-300" />
                                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                                  Miya
                                </div>
                              </motion.button>

                              {/* Yurak zonasi */}
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleAnatomyZoneClick("heart")}
                                className="absolute top-[45%] left-[44%] w-36 h-36 rounded-full bg-red-500/20 hover:bg-red-500/40 border-2 border-red-500 transition-all duration-300 flex items-center justify-center group"
                              >
                                <div className="w-10 h-10 bg-transparent rounded-full group-hover:scale-110 transition-transform duration-300" />
                                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                                  Yurak
                                </div>
                              </motion.button>

                              {/* Mushaklar zonasi */}
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleAnatomyZoneClick("muscles")}
                                className="absolute top-[55%] right-[29%] w-36 h-36 rounded-full bg-green-500/20 hover:bg-green-500/40 border-2 border-green-500 transition-all duration-300 flex items-center justify-center group"
                              >
                                <div className="w-8 h-8 bg-transparent rounded-full group-hover:scale-110 transition-transform duration-300" />
                                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                                  Mushaklar
                                </div>
                              </motion.button>

                              {/* Mushaklar chap zonasi */}
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleAnatomyZoneClick("muscles")}
                                className="absolute top-[55%] right-[59%] w-36 h-36 rounded-full bg-green-500/20 hover:bg-green-500/40 border-2 border-green-500 transition-all duration-300 flex items-center justify-center group"
                              >
                                <div className="w-8 h-8 bg-transparent rounded-full group-hover:scale-110 transition-transform duration-300" />
                                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                                  Mushaklar
                                </div>
                              </motion.button>

                              {/* Yo'riqnoma */}
                              {/* <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-2xl p-4">
                                <h4 className="font-semibold text-gray-800 mb-2">Interaktiv anatomiya</h4>
                                <p className="text-sm text-gray-600 mb-2">
                                  Organlar ustiga bosing va ular haqida qiziqarli ma'lumotlarni video orqali ko'ring
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  <Badge variant="outline" className="text-blue-600 border-blue-600">
                                    🧠 Miya
                                  </Badge>
                                  <Badge variant="outline" className="text-red-600 border-red-600">
                                    ❤️ Yurak
                                  </Badge>
                                  <Badge variant="outline" className="text-green-600 border-green-600">
                                    💪 Mushaklar
                                  </Badge>
                                </div>
                              </div> */}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Mening tanlovlarim */}
              {activeTab === "mening_tanlovlarim" && (
                <div className="space-y-8">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 p-8 text-white"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-bold">Mening tanlovlarim</h2>
                          <p className="max-w-[600px] text-white/80">
                            Qatnashgan va ariza bergan tanlovlaringiz ro'yxati va natijalari.
                          </p>
                        </div>
                        <Button
                          className="w-fit rounded-2xl bg-white text-orange-700 hover:bg-white/90"
                          onClick={() => setActiveTab("mening_tanlovlarim")}
                        >
                          <Plus className="mr-2 h-4 w-4" />
                          Yangi tanlovga ariza
                        </Button>
                      </div>
                    </motion.div>
                  </section>

                  {/* Mening tanlovlarim ro'yxati */}
                  <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Qatnashgan tanlovlar</h2>
                    <div className="grid grid-cols-1 gap-6">
                      {myCompetitions.map((competition, index) => (
                        <motion.div
                          key={competition.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          whileHover={{ scale: 1.02, y: -5 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300">
                            <CardContent className="p-6">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-xl font-semibold">{competition.name}</h3>
                                    <Badge
                                      className={cn(
                                        "rounded-xl",
                                        competition.status === "completed" && "bg-green-500",
                                        competition.status === "in_progress" && "bg-blue-500",
                                        competition.status === "applied" && "bg-amber-500",
                                      )}
                                    >
                                      {competition.status === "completed" && "Yakunlangan"}
                                      {competition.status === "in_progress" && "Jarayonda"}
                                      {competition.status === "applied" && "Ariza berilgan"}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground mb-3">{competition.description}</p>
                                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                    <div>
                                      <p className="text-sm text-muted-foreground">Natija</p>
                                      <p className="font-medium">{competition.result}</p>
                                    </div>
                                    <div>
                                      <p className="text-sm text-muted-foreground">Sana</p>
                                      <p className="font-medium">{competition.date}</p>
                                    </div>
                                    <div>
                                      <p className="text-sm text-muted-foreground">Ball</p>
                                      <p className="font-medium">{competition.points} ball</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                  {competition.certificate && (
                                    <Button
                                      size="sm"
                                      className="rounded-2xl"
                                      onClick={() => handleDownloadCertificate(competition.name)}
                                    >
                                      <Download className="mr-2 h-4 w-4" />
                                      Sertifikat
                                    </Button>
                                  )}
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="rounded-2xl bg-transparent"
                                    onClick={() => handleViewCompetitionDetails(competition)}
                                  >
                                    <Eye className="mr-2 h-4 w-4" />
                                    Batafsil
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </section>

                  {/* Yangi tanlovlar */}
                  <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Mavjud tanlovlar</h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {upcomingEvents.map((event) => (
                        <motion.div key={event.id} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                          <Card className="rounded-3xl border hover:border-primary/50 transition-all duration-300">
                            <CardHeader>
                              <div className="flex items-center justify-between">
                                <CardTitle className="text-lg">{event.name}</CardTitle>
                                <Badge className="rounded-xl bg-amber-500">{event.prize}</Badge>
                              </div>
                              <CardDescription>{event.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <p className="text-muted-foreground">Tanlov sanasi</p>
                                  <p className="font-medium">{event.date}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Ariza muddati</p>
                                  <p className="font-medium">{event.deadline}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Ishtirokchilar</p>
                                  <p className="font-medium">{event.participants} kishi</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Kategoriya</p>
                                  <p className="font-medium">{event.category}</p>
                                </div>
                              </div>
                            </CardContent>
                            <CardFooter className="flex gap-2">
                              <Button className="flex-1 rounded-2xl" onClick={() => handleApplyToEvent(event)}>
                                Ariza berish
                              </Button>
                              <Button
                                variant="outline"
                                size="icon"
                                className="rounded-2xl bg-transparent"
                                onClick={() => handleShareEvent(event.name)}
                              >
                                <Share2 className="h-4 w-4" />
                              </Button>
                            </CardFooter>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* Natijalar */}
              {activeTab === "natijalar" && (
                <div className="space-y-8">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 p-8 text-white"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-bold">Tanlovlar natijalari</h2>
                          <p className="max-w-[600px] text-white/80">
                            O'tkazilgan tanlovlar bo'yicha natijalar va g'oliblar ro'yxati.
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            className="rounded-2xl bg-white/20 border-white text-white hover:bg-white/30"
                          >
                            <Filter className="mr-2 h-4 w-4" />
                            Filter
                          </Button>
                          <Button
                            variant="outline"
                            className="rounded-2xl bg-white/20 border-white text-white hover:bg-white/30"
                          >
                            <ArrowUpDown className="mr-2 h-4 w-4" />
                            Saralash
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  </section>

                  <div className="space-y-6">
                    {results.map((result, index) => (
                      <motion.div
                        key={result.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300">
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <div>
                                <CardTitle className="text-xl">{result.competition}</CardTitle>
                                <CardDescription className="mt-1">{result.description}</CardDescription>
                              </div>
                              <div className="text-right">
                                <Badge variant="outline" className="rounded-xl mb-2">
                                  {result.date}
                                </Badge>
                                <p className="text-sm text-muted-foreground">{result.totalParticipants} ishtirokchi</p>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <h4 className="font-semibold">G'oliblar:</h4>
                              <div className="space-y-3">
                                {result.winners.map((winner, winnerIndex) => (
                                  <div
                                    key={winner.name}
                                    className="flex items-center justify-between p-4 rounded-2xl bg-muted/50 hover:bg-muted/70 transition-colors"
                                  >
                                    <div className="flex items-center gap-4">
                                      <div
                                        className={cn(
                                          "flex h-10 w-10 items-center justify-center rounded-full text-white font-bold",
                                          winnerIndex === 0 && "bg-amber-500",
                                          winnerIndex === 1 && "bg-gray-400",
                                          winnerIndex === 2 && "bg-amber-600",
                                        )}
                                      >
                                        {winnerIndex + 1}
                                      </div>
                                      <div>
                                        <p className="font-semibold">{winner.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                          {winner.faculty} fakulteti, {winner.course}-kurs
                                        </p>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <p className="font-bold text-lg">{winner.points} ball</p>
                                      <p className="text-sm text-green-600 font-medium">{winner.prize}</p>
                                      <Button size="sm" variant="outline" className="rounded-xl mt-2 bg-transparent">
                                        <Download className="mr-1 h-3 w-3" />
                                        Sertifikat
                                      </Button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                          <CardFooter>
                            <Button
                              variant="outline"
                              className="rounded-2xl bg-transparent"
                              onClick={() => handleViewResultDetails(result)}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              Barcha natijalarni ko'rish
                            </Button>
                          </CardFooter>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* So'rovnomalar */}
              {activeTab === "sorovnomalar" && (
                <div className="space-y-8">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 p-8 text-white"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-bold">So'rovnomalar</h2>
                          <p className="max-w-[600px] text-white/80">
                            Universitet tomonidan o'tkaziladigan so'rovnomalarda qatnashing.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </section>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {surveys.map((survey, index) => (
                      <motion.div
                        key={survey.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        whileHover={{ scale: 1.02, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300">
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-lg">{survey.title}</CardTitle>
                              <Badge className={cn("rounded-xl", survey.completed ? "bg-green-500" : "bg-amber-500")}>
                                {survey.completed ? "Bajarilgan" : "Kutilmoqda"}
                              </Badge>
                            </div>
                            <CardDescription>{survey.description}</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <p className="text-muted-foreground">Savollar soni</p>
                                <p className="font-medium">{survey.questions.length || "N/A"} ta</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Muddat</p>
                                <p className="font-medium">{survey.deadline}</p>
                              </div>
                            </div>
                          </CardContent>
                          <CardFooter>
                            <Button
                              className="w-full rounded-2xl"
                              disabled={survey.completed}
                              onClick={() => !survey.completed && handleStartSurvey(survey)}
                            >
                              {survey.completed ? (
                                <>
                                  <CheckCircle className="mr-2 h-4 w-4" />
                                  Bajarilgan
                                </>
                              ) : (
                                "So'rovnomani boshlash"
                              )}
                            </Button>
                          </CardFooter>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reyting */}
              {activeTab === "reyting" && (
                <div className="space-y-8">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-white"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-bold">Talabalar reytingi</h2>
                          <p className="max-w-[600px] text-white/80">
                            Faollik ballari bo'yicha talabalar reytingi va statistikasi.
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            className="rounded-2xl bg-white/20 border-white text-white hover:bg-white/30"
                          >
                            <Filter className="mr-2 h-4 w-4" />
                            Fakultet
                          </Button>
                          <Button
                            variant="outline"
                            className="rounded-2xl bg-white/20 border-white text-white hover:bg-white/30"
                          >
                            <ArrowUpDown className="mr-2 h-4 w-4" />
                            Ball
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  </section>

                  {/* Top 3 talabalar */}
                  <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Eng faol talabalar</h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                      {studentRanking.slice(0, 3).map((student, index) => (
                        <motion.div
                          key={student.name}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          whileHover={{ scale: 1.02, y: -5 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Card
                            className={cn(
                              "rounded-3xl border-2 transition-all duration-300",
                              index === 0 && "border-amber-500 bg-gradient-to-br from-amber-50 to-amber-100",
                              index === 1 && "border-gray-400 bg-gradient-to-br from-gray-50 to-gray-100",
                              index === 2 && "border-amber-600 bg-gradient-to-br from-orange-50 to-orange-100",
                            )}
                          >
                            <CardHeader className="text-center">
                              <div className="flex justify-center mb-4">
                                <div className="relative">
                                  <div
                                    className={cn(
                                      "flex h-20 w-20 items-center justify-center rounded-full text-white text-3xl font-bold shadow-lg",
                                      index === 0 && "bg-gradient-to-br from-amber-400 to-amber-600",
                                      index === 1 && "bg-gradient-to-br from-gray-300 to-gray-500",
                                      index === 2 && "bg-gradient-to-br from-amber-500 to-amber-700",
                                    )}
                                  >
                                    {student.rank}
                                  </div>
                                  {index === 0 && (
                                    <div className="absolute -top-2 -right-2">
                                      <div className="h-6 w-6 bg-amber-500 rounded-full flex items-center justify-center">
                                        <Trophy className="h-4 w-4 text-white" />
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <Avatar className="h-16 w-16 mx-auto mb-3 border-4 border-white shadow-lg">
                                <AvatarImage src={student.avatar || "/placeholder.svg"} alt={student.name} />
                                <AvatarFallback>
                                  {student.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <CardTitle className="text-lg">{student.name}</CardTitle>
                              <CardDescription>
                                {student.faculty} fakulteti, {student.course}-kurs
                              </CardDescription>
                            </CardHeader>
                            <CardContent className="text-center space-y-3">
                              <div className="text-4xl font-bold text-primary">{student.points}</div>
                              <p className="text-sm text-muted-foreground">faollik balli</p>

                              <div className="grid grid-cols-2 gap-3 text-sm">
                                <div className="bg-white/50 rounded-2xl p-2">
                                  <div className="font-bold text-green-600">{student.wonCompetitions}</div>
                                  <div className="text-muted-foreground">G'olib</div>
                                </div>
                                <div className="bg-white/50 rounded-2xl p-2">
                                  <div className="font-bold text-blue-600">{student.competitions}</div>
                                  <div className="text-muted-foreground">Tanlov</div>
                                </div>
                              </div>

                              <Badge variant="outline" className="rounded-xl">
                                {student.totalPrize}
                              </Badge>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </section>

                  {/* Umumiy reyting jadvali */}
                  <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Umumiy reyting</h2>
                    <Card className="rounded-3xl border-2">
                      <CardContent className="p-0">
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead className="bg-muted/50">
                              <tr>
                                <th className="p-4 text-left font-semibold">O'rin</th>
                                <th className="p-4 text-left font-semibold">Talaba</th>
                                <th className="p-4 text-left font-semibold">Fakultet</th>
                                <th className="p-4 text-left font-semibold">Kurs</th>
                                <th className="p-4 text-left font-semibold">Balllar</th>
                                <th className="p-4 text-left font-semibold">Tanlovlar</th>
                                <th className="p-4 text-left font-semibold">G'olib</th>
                                <th className="p-4 text-left font-semibold">Mukofot</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y">
                              {studentRanking.map((student) => (
                                <motion.tr
                                  key={student.name}
                                  whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
                                  className="transition-colors"
                                >
                                  <td className="p-4">
                                    <div
                                      className={cn(
                                        "flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm",
                                        student.rank <= 3 && student.rank === 1 && "bg-amber-500",
                                        student.rank <= 3 && student.rank === 2 && "bg-gray-400",
                                        student.rank <= 3 && student.rank === 3 && "bg-amber-600",
                                        student.rank > 3 && "bg-muted text-foreground",
                                      )}
                                    >
                                      {student.rank}
                                    </div>
                                  </td>
                                  <td className="p-4">
                                    <div className="flex items-center gap-3">
                                      <Avatar className="h-8 w-8">
                                        <AvatarImage src={student.avatar || "/placeholder.svg"} alt={student.name} />
                                        <AvatarFallback className="text-xs">
                                          {student.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="font-medium">{student.name}</span>
                                    </div>
                                  </td>
                                  <td className="p-4">{student.faculty}</td>
                                  <td className="p-4">{student.course}-kurs</td>
                                  <td className="p-4 font-semibold text-primary">{student.points}</td>
                                  <td className="p-4">{student.competitions}</td>
                                  <td className="p-4">
                                    <Badge variant="outline" className="rounded-xl">
                                      {student.wonCompetitions}
                                    </Badge>
                                  </td>
                                  <td className="p-4 text-sm text-green-600 font-medium">{student.totalPrize}</td>
                                </motion.tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  </section>

                  {/* Reyting statistikasi */}
                  <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Reyting statistikasi</h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                      <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300">
                        <CardContent className="p-6 text-center">
                          <div className="text-3xl font-bold text-blue-600 mb-2">{studentRanking.length}</div>
                          <p className="text-sm text-muted-foreground">Jami talabalar</p>
                        </CardContent>
                      </Card>

                      <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300">
                        <CardContent className="p-6 text-center">
                          <div className="text-3xl font-bold text-green-600 mb-2">
                            {studentRanking.reduce((sum, s) => sum + s.competitions, 0)}
                          </div>
                          <p className="text-sm text-muted-foreground">Jami tanlovlar</p>
                        </CardContent>
                      </Card>

                      <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300">
                        <CardContent className="p-6 text-center">
                          <div className="text-3xl font-bold text-amber-600 mb-2">
                            {studentRanking.reduce((sum, s) => sum + s.points, 0)}
                          </div>
                          <p className="text-sm text-muted-foreground">Jami balllar</p>
                        </CardContent>
                      </Card>

                      <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300">
                        <CardContent className="p-6 text-center">
                          <div className="text-3xl font-bold text-purple-600 mb-2">
                            {studentRanking.reduce((sum, s) => sum + s.certificates, 0)}
                          </div>
                          <p className="text-sm text-muted-foreground">Sertifikatlar</p>
                        </CardContent>
                      </Card>
                    </div>
                  </section>
                </div>
              )}

              {/* Kalendar tadbirlar */}
              {activeTab === "kalendar_tadbirlar" && (
                <div className="space-y-8">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 p-8 text-white"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-bold">Kalendar tadbirlar</h2>
                          <p className="max-w-[600px] text-white/80">
                            Barcha tadbirlar va tanlovlarning sanasi ko'rsatilgan kalendar.
                          </p>
                        </div>
                        <Button
                          className="w-fit rounded-2xl bg-white text-emerald-700 hover:bg-white/90"
                          onClick={() => alert("Eslatma qo'shish funksiyasi ishlab chiqilmoqda")}
                        >
                          <Plus className="mr-2 h-4 w-4" />
                          Eslatma qo'shish
                        </Button>
                      </div>
                    </motion.div>
                  </section>

                  {/* Yaqin tadbirlar */}
                  <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Yaqin tadbirlar</h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {calendarEvents.slice(0, 6).map((event, index) => (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          whileHover={{ scale: 1.02, y: -5 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Card className="rounded-3xl border-2 hover:border-primary/50 transition-all duration-300">
                            <CardHeader className="pb-2">
                              <div className="flex items-center justify-between">
                                <Badge
                                  className={cn(
                                    "rounded-xl",
                                    event.type === "event" && "bg-blue-500",
                                    event.type === "deadline" && "bg-red-500",
                                    event.type === "meeting" && "bg-purple-500",
                                    event.type === "celebration" && "bg-pink-500",
                                  )}
                                >
                                  {event.type === "event" && "Tadbir"}
                                  {event.type === "deadline" && "Muddat"}
                                  {event.type === "meeting" && "Yig'ilish"}
                                  {event.type === "celebration" && "Bayram"}
                                </Badge>
                                <div className="text-right">
                                  <p className="text-sm font-medium">{event.date}</p>
                                  <p className="text-xs text-muted-foreground">{event.time}</p>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <h3 className="font-semibold mb-2">{event.title}</h3>
                              <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
                              <div className="space-y-1 text-xs">
                                <div className="flex items-center gap-1">
                                  <span className="text-muted-foreground">Joyi:</span>
                                  <span>{event.location}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="text-muted-foreground">Tashkilotchi:</span>
                                  <span>{event.organizer}</span>
                                </div>
                              </div>
                            </CardContent>
                            <CardFooter className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="rounded-2xl bg-transparent flex-1"
                                onClick={() => handleSetReminder(event.title)}
                              >
                                <Bell className="mr-2 h-4 w-4" />
                                Eslatma
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="rounded-2xl bg-transparent"
                                onClick={() => handleViewCalendarEventDetails(event)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </CardFooter>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </section>

                  {/* Kalendar ko'rinishi */}
                  <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Kalendar ko'rinishi</h2>
                    <Card className="rounded-3xl border-2">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>{formatDate(currentMonth)}</CardTitle>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="rounded-2xl bg-transparent"
                              onClick={() => navigateMonth(-1)}
                            >
                              <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="rounded-2xl bg-transparent"
                              onClick={() => navigateMonth(1)}
                            >
                              <ChevronRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-7 gap-2 mb-4">
                          {["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"].map((day) => (
                            <div key={day} className="p-2 text-center font-semibold text-muted-foreground">
                              {day}
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-7 gap-2">
                          {/* Empty cells for days before month starts */}
                          {Array.from(
                            {
                              length: getFirstDayOfMonth(currentMonth) === 0 ? 6 : getFirstDayOfMonth(currentMonth) - 1,
                            },
                            (_, i) => (
                              <div key={`empty-${i}`} className="p-2" />
                            ),
                          )}

                          {/* Days of the month */}
                          {Array.from({ length: getDaysInMonth(currentMonth) }, (_, i) => {
                            const day = i + 1
                            const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
                            const events = getEventsForDate(date)
                            const hasEvents = events.length > 0
                            const isToday = date.toDateString() === new Date().toDateString()

                            return (
                              <div
                                key={day}
                                className={cn(
                                  "p-2 text-center rounded-2xl cursor-pointer transition-colors min-h-[40px] flex flex-col items-center justify-center relative",
                                  hasEvents && "bg-primary text-primary-foreground font-semibold",
                                  !hasEvents && "hover:bg-muted",
                                  isToday && !hasEvents && "bg-blue-100 text-blue-600 font-semibold",
                                  selectedDate?.toDateString() === date.toDateString() && "ring-2 ring-primary",
                                )}
                                onClick={() => {
                                  setSelectedDate(date)
                                  if (events.length > 0) {
                                    handleViewCalendarEventDetails(events[0])
                                  }
                                }}
                              >
                                <span className="text-sm">{day}</span>
                                {hasEvents && (
                                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                                    <div className="w-1 h-1 bg-white rounded-full" />
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  </section>

                  {/* Tadbirlar ro'yxati */}
                  <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Barcha tadbirlar</h2>
                    <Card className="rounded-3xl border-2">
                      <CardContent className="p-0">
                        <div className="divide-y">
                          {calendarEvents.map((event) => (
                            <motion.div
                              key={event.id}
                              whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
                              className="p-4 flex items-center justify-between cursor-pointer"
                              onClick={() => handleViewCalendarEventDetails(event)}
                            >
                              <div className="flex items-center gap-4">
                                <div className="text-center min-w-[60px]">
                                  <div className="text-lg font-bold">{event.date.split("-")[2]}</div>
                                  <div className="text-xs text-muted-foreground">
                                    {new Date(event.date).toLocaleDateString("uz-UZ", { month: "short" })}
                                  </div>
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-semibold">{event.title}</h4>
                                  <p className="text-sm text-muted-foreground">{event.description}</p>
                                  <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                                    <span>{event.time}</span>
                                    <span>{event.location}</span>
                                    <span>{event.organizer}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge
                                  className={cn(
                                    "rounded-xl",
                                    event.type === "event" && "bg-blue-500",
                                    event.type === "deadline" && "bg-red-500",
                                    event.type === "meeting" && "bg-purple-500",
                                    event.type === "celebration" && "bg-pink-500",
                                  )}
                                >
                                  {event.type === "event" && "Tadbir"}
                                  {event.type === "deadline" && "Muddat"}
                                  {event.type === "meeting" && "Yig'ilish"}
                                  {event.type === "celebration" && "Bayram"}
                                </Badge>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="rounded-xl"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleSetReminder(event.title)
                                  }}
                                >
                                  <Bell className="h-4 w-4" />
                                </Button>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </section>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Event Details Modal */}
      {showEventDetails && selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-background rounded-3xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">{selectedEvent.name}</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowEventDetails(false)} className="rounded-2xl">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Tavsif</h3>
                <p className="text-muted-foreground">{selectedEvent.fullDescription}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Tanlov sanasi</h4>
                  <p className="font-semibold">{selectedEvent.date}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Ariza muddati</h4>
                  <p className="font-semibold">{selectedEvent.deadline}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Mukofot</h4>
                  <p className="font-semibold">{selectedEvent.prize}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Ishtirokchilar</h4>
                  <p className="font-semibold">{selectedEvent.participants} kishi</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Talablar</h3>
                <ul className="space-y-1">
                  {selectedEvent.requirements.map((req, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Tanlov bosqichlari</h3>
                <div className="space-y-2">
                  {selectedEvent.stages.map((stage, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                        {index + 1}
                      </div>
                      <span className="text-sm">{stage}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button className="flex-1 rounded-2xl" onClick={() => handleApplyToEvent(selectedEvent)}>
                  Ariza berish
                </Button>
                <Button
                  variant="outline"
                  className="rounded-2xl bg-transparent"
                  onClick={() => handleShareEvent(selectedEvent.name)}
                >
                  <Share2 className="mr-2 h-4 w-4" />
                  Ulashish
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Application Form Modal */}
      {showApplicationForm && selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-background rounded-3xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Ariza topshirish</h2>
                <p className="text-muted-foreground">{selectedEvent.name}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setShowApplicationForm(false)} className="rounded-2xl">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">To'liq ism</Label>
                  <Input
                    id="fullName"
                    value={applicationData.fullName}
                    onChange={(e) => setApplicationData({ ...applicationData, fullName: e.target.value })}
                    className="rounded-2xl"
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="studentId">Talaba ID</Label>
                  <Input
                    id="studentId"
                    value={applicationData.studentId}
                    onChange={(e) => setApplicationData({ ...applicationData, studentId: e.target.value })}
                    className="rounded-2xl"
                    readOnly
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="faculty">Fakultet</Label>
                  <Input
                    id="faculty"
                    value={applicationData.faculty}
                    onChange={(e) => setApplicationData({ ...applicationData, faculty: e.target.value })}
                    className="rounded-2xl"
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="course">Kurs</Label>
                  <Input
                    id="course"
                    value={applicationData.course}
                    onChange={(e) => setApplicationData({ ...applicationData, course: e.target.value })}
                    className="rounded-2xl"
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="group">Guruh</Label>
                  <Input
                    id="group"
                    value={applicationData.group}
                    onChange={(e) => setApplicationData({ ...applicationData, group: e.target.value })}
                    className="rounded-2xl"
                    readOnly
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon raqam</Label>
                  <Input
                    id="phone"
                    value={applicationData.phone}
                    onChange={(e) => setApplicationData({ ...applicationData, phone: e.target.value })}
                    className="rounded-2xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    value={applicationData.email}
                    onChange={(e) => setApplicationData({ ...applicationData, email: e.target.value })}
                    className="rounded-2xl"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectTitle">Loyiha nomi</Label>
                <Input
                  id="projectTitle"
                  value={applicationData.projectTitle}
                  onChange={(e) => setApplicationData({ ...applicationData, projectTitle: e.target.value })}
                  className="rounded-2xl"
                  placeholder="Loyihangiz nomini kiriting"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectDescription">Loyiha tavsifi</Label>
                <Textarea
                  id="projectDescription"
                  value={applicationData.projectDescription}
                  onChange={(e) => setApplicationData({ ...applicationData, projectDescription: e.target.value })}
                  className="rounded-2xl min-h-[100px]"
                  placeholder="Loyihangiz haqida batafsil ma'lumot bering"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="teamMembers">Jamoa a'zolari (ixtiyoriy)</Label>
                <Textarea
                  id="teamMembers"
                  value={applicationData.teamMembers}
                  onChange={(e) => setApplicationData({ ...applicationData, teamMembers: e.target.value })}
                  className="rounded-2xl"
                  placeholder="Jamoa a'zolarining ism-familiyalarini kiriting"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="motivation">Motivatsiya xati</Label>
                <Textarea
                  id="motivation"
                  value={applicationData.motivation}
                  onChange={(e) => setApplicationData({ ...applicationData, motivation: e.target.value })}
                  className="rounded-2xl min-h-[100px]"
                  placeholder="Nima uchun bu tanlovda qatnashmoqchisiz?"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button className="flex-1 rounded-2xl" onClick={handleSubmitApplication}>
                  <Send className="mr-2 h-4 w-4" />
                  Ariza topshirish
                </Button>
                <Button
                  variant="outline"
                  className="rounded-2xl bg-transparent"
                  onClick={() => setShowApplicationForm(false)}
                >
                  Bekor qilish
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Survey Form Modal */}
      {showSurveyForm && selectedSurvey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-background rounded-3xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">{selectedSurvey.title}</h2>
                <p className="text-muted-foreground">{selectedSurvey.description}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setShowSurveyForm(false)} className="rounded-2xl">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-6">
              {selectedSurvey.questions.map((question, index) => (
                <div key={question.id} className="space-y-3">
                  <Label className="text-base font-medium">
                    {index + 1}. {question.question}
                  </Label>

                  {question.type === "radio" && (
                    <RadioGroup
                      value={surveyAnswers[question.id] || ""}
                      onValueChange={(value) => setSurveyAnswers({ ...surveyAnswers, [question.id]: value })}
                    >
                      {question.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="flex items-center space-x-2">
                          <RadioGroupItem value={option} id={`${question.id}-${optionIndex}`} />
                          <Label htmlFor={`${question.id}-${optionIndex}`}>{option}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  )}

                  {question.type === "checkbox" && (
                    <div className="space-y-2">
                      {question.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="flex items-center space-x-2">
                          <Checkbox
                            id={`${question.id}-${optionIndex}`}
                            checked={(surveyAnswers[question.id] || []).includes(option)}
                            onCheckedChange={(checked) => {
                              const currentAnswers = surveyAnswers[question.id] || []
                              if (checked) {
                                setSurveyAnswers({
                                  ...surveyAnswers,
                                  [question.id]: [...currentAnswers, option],
                                })
                              } else {
                                setSurveyAnswers({
                                  ...surveyAnswers,
                                  [question.id]: currentAnswers.filter((a) => a !== option),
                                })
                              }
                            }}
                          />
                          <Label htmlFor={`${question.id}-${optionIndex}`}>{option}</Label>
                        </div>
                      ))}
                    </div>
                  )}

                  {question.type === "select" && (
                    <Select
                      value={surveyAnswers[question.id] || ""}
                      onValueChange={(value) => setSurveyAnswers({ ...surveyAnswers, [question.id]: value })}
                    >
                      <SelectTrigger className="rounded-2xl">
                        <SelectValue placeholder="Tanlang..." />
                      </SelectTrigger>
                      <SelectContent>
                        {question.options.map((option, optionIndex) => (
                          <SelectItem key={optionIndex} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}

                  {question.type === "textarea" && (
                    <Textarea
                      value={surveyAnswers[question.id] || ""}
                      onChange={(e) => setSurveyAnswers({ ...surveyAnswers, [question.id]: e.target.value })}
                      className="rounded-2xl min-h-[100px]"
                      placeholder="Javobingizni kiriting..."
                    />
                  )}
                </div>
              ))}

              <div className="flex gap-3 pt-4">
                <Button className="flex-1 rounded-2xl" onClick={handleSubmitSurvey}>
                  <Send className="mr-2 h-4 w-4" />
                  So'rovnomani topshirish
                </Button>
                <Button
                  variant="outline"
                  className="rounded-2xl bg-transparent"
                  onClick={() => setShowSurveyForm(false)}
                >
                  Bekor qilish
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Competition Details Modal */}
      {showCompetitionDetails && selectedCompetition && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-background rounded-3xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">{selectedCompetition.name}</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowCompetitionDetails(false)}
                className="rounded-2xl"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Tavsif</h3>
                <p className="text-muted-foreground">{selectedCompetition.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Holat</h4>
                  <Badge
                    className={cn(
                      "rounded-xl",
                      selectedCompetition.status === "completed" && "bg-green-500",
                      selectedCompetition.status === "in_progress" && "bg-blue-500",
                      selectedCompetition.status === "applied" && "bg-amber-500",
                    )}
                  >
                    {selectedCompetition.status === "completed" && "Yakunlangan"}
                    {selectedCompetition.status === "in_progress" && "Jarayonda"}
                    {selectedCompetition.status === "applied" && "Ariza berilgan"}
                  </Badge>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Sana</h4>
                  <p className="font-semibold">{selectedCompetition.date}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Natija</h4>
                  <p className="font-semibold">{selectedCompetition.result}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Ball</h4>
                  <p className="font-semibold">{selectedCompetition.points} ball</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Ishtirokchilar</h4>
                  <p className="font-semibold">{selectedCompetition.participants} kishi</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Mukofot</h4>
                  <p className="font-semibold">{selectedCompetition.prize}</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                {selectedCompetition.certificate && (
                  <Button
                    className="flex-1 rounded-2xl"
                    onClick={() => handleDownloadCertificate(selectedCompetition.name)}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Sertifikat yuklash
                  </Button>
                )}
                <Button
                  variant="outline"
                  className="rounded-2xl bg-transparent"
                  onClick={() => setShowCompetitionDetails(false)}
                >
                  Yopish
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Result Details Modal */}
      {showResultDetails && selectedResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-background rounded-3xl p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">{selectedResult.competition}</h2>
                <p className="text-muted-foreground">{selectedResult.description}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setShowResultDetails(false)} className="rounded-2xl">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{selectedResult.totalParticipants}</div>
                  <p className="text-sm text-muted-foreground">Jami ishtirokchilar</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{selectedResult.winners.length}</div>
                  <p className="text-sm text-muted-foreground">G'oliblar</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">{selectedResult.category}</div>
                  <p className="text-sm text-muted-foreground">Kategoriya</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Barcha g'oliblar</h3>
                <div className="space-y-3">
                  {selectedResult.winners.map((winner, index) => (
                    <div key={winner.name} className="flex items-center justify-between p-4 rounded-2xl bg-muted/50">
                      <div className="flex items-center gap-4">
                        <div
                          className={cn(
                            "flex h-12 w-12 items-center justify-center rounded-full text-white font-bold text-lg",
                            index === 0 && "bg-amber-500",
                            index === 1 && "bg-gray-400",
                            index === 2 && "bg-amber-600",
                          )}
                        >
                          {index + 1}
                        </div>
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/placeholder.svg?height=40&width=40" alt={winner.name} />
                          <AvatarFallback>
                            {winner.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-lg">{winner.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {winner.faculty} fakulteti, {winner.course}-kurs
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-2xl text-primary">{winner.points} ball</p>
                        <p className="text-lg text-green-600 font-medium">{winner.prize}</p>
                        <Button size="sm" variant="outline" className="rounded-xl mt-2 bg-transparent">
                          <Download className="mr-1 h-3 w-3" />
                          Sertifikat
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  className="rounded-2xl bg-transparent"
                  onClick={() => setShowResultDetails(false)}
                >
                  Yopish
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Calendar Event Details Modal */}
      {showCalendarEventDetails && selectedCalendarEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-background rounded-3xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">{selectedCalendarEvent.title}</h2>
                <Badge
                  className={cn(
                    "rounded-xl mt-2",
                    selectedCalendarEvent.type === "event" && "bg-blue-500",
                    selectedCalendarEvent.type === "deadline" && "bg-red-500",
                    selectedCalendarEvent.type === "meeting" && "bg-purple-500",
                    selectedCalendarEvent.type === "celebration" && "bg-pink-500",
                  )}
                >
                  {selectedCalendarEvent.type === "event" && "Tadbir"}
                  {selectedCalendarEvent.type === "deadline" && "Muddat"}
                  {selectedCalendarEvent.type === "meeting" && "Yig'ilish"}
                  {selectedCalendarEvent.type === "celebration" && "Bayram"}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowCalendarEventDetails(false)}
                className="rounded-2xl"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Tavsif</h3>
                <p className="text-muted-foreground">{selectedCalendarEvent.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Sana</h4>
                  <p className="font-semibold">{selectedCalendarEvent.date}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Vaqt</h4>
                  <p className="font-semibold">{selectedCalendarEvent.time}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Joyi</h4>
                  <p className="font-semibold">{selectedCalendarEvent.location}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Tashkilotchi</h4>
                  <p className="font-semibold">{selectedCalendarEvent.organizer}</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button className="flex-1 rounded-2xl" onClick={() => handleSetReminder(selectedCalendarEvent.title)}>
                  <Bell className="mr-2 h-4 w-4" />
                  Eslatma o'rnatish
                </Button>
                <Button
                  variant="outline"
                  className="rounded-2xl bg-transparent"
                  onClick={() => handleShareEvent(selectedCalendarEvent.title)}
                >
                  <Share2 className="mr-2 h-4 w-4" />
                  Ulashish
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
