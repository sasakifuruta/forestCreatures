import { ArrowLeft, MapPin, Clock, Star, Edit3, Trash2, Image } from 'lucide-react';
import Header from "../../components/Header";

const Detail = () => {
    const species = {
        id: 1,
        name: 'カワセミ',
        latin: 'Alcedo atthis',
        category: '鳥類',
        photos: [
            '/images/kingfisher1.jpg',
            '/images/kingfisher2.jpg',
            '/images/kingfisher3.jpg'
        ],
        lastUpdate: '2日前',
        featured: true,
        rarity: '普通',
        location: '池周辺',
        description:
            'カワセミは美しい青い羽を持つ小型の鳥で、水辺に生息しています。魚を捕まえるとき、水中に素早く飛び込む姿が特徴的です。',
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
            <Header />

            <div className="max-w-5xl mx-auto px-4 py-6">
                <button
                    onClick={() => window.history.back()}
                    className="flex items-center gap-2 text-gray-600 hover:text-green-600 mb-6"
                >
                    <ArrowLeft size={18} />
                    戻る
                </button>

                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                    <div className="relative h-72 bg-gradient-to-br from-blue-200 to-cyan-300 flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center justify-center text-7xl opacity-60">🐦</div>

                        {species.featured && (
                            <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                <Star size={12} />
                                注目
                            </div>
                        )}

                        <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-lg text-sm">
                            📷 {species.photos.length}枚
                        </div>
                    </div>

                    <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">{species.name}</h1>
                                <p className="text-sm text-gray-500 italic">{species.latin}</p>
                            </div>
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                {species.category}
                            </span>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
                            <div className="flex items-center gap-2">
                                <MapPin size={14} />
                                <span>{species.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={14} />
                                <span>最終更新: {species.lastUpdate}</span>
                            </div>
                            <div>
                                <span
                                    className={`px-2 py-1 rounded-full text-xs font-medium ${species.rarity === '極希少'
                                            ? 'bg-red-500 text-white'
                                            : species.rarity === '希少'
                                                ? 'bg-orange-100 text-orange-800'
                                                : 'bg-green-100 text-green-800'
                                        }`}
                                >
                                    {species.rarity}
                                </span>
                            </div>
                        </div>

                        <p className="text-gray-700 leading-relaxed mb-6">
                            {species.description}
                        </p>

                        <div className="mb-6">
                            <h2 className="text-lg font-semibold text-gray-800 mb-3">写真</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                {species.photos.map((src, idx) => (
                                    <div
                                        key={idx}
                                        className="aspect-square rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center"
                                    >
                                        <Image className="text-gray-400" size={40} />
                                        {/* 実際はimgタグを使用 */}
                                        {/* <img src={src} alt={`${species.name}-${idx}`} className="object-cover w-full h-full" /> */}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-end gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium">
                                <Edit3 size={16} />
                                編集
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg text-sm font-medium">
                                <Trash2 size={16} />
                                削除
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Detail;
