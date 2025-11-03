import { Search, Plus, Edit3, Trash2, MapPin, Star, Clock, Filter} from 'lucide-react';
import Header from "../../components/Header";

const Index = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <Header></Header>
        {/* <Header title="検索結果" rightContent={
            <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">田中 太郎さん</span>
                <User size={20} className="text-gray-600" />
            </div>
        } /> */}

        <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
                <div className="flex gap-4 items-center">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            defaultValue="カワセミ"
                            placeholder="生き物の名前や特徴で検索..."
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>
                    <button className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium">
                        検索
                    </button>
                    <button className="p-3 border border-gray-200 hover:bg-gray-50 rounded-xl">
                        <Filter size={18} className="text-gray-600" />
                    </button>
                </div>
            </div>

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">検索結果</h2>
                    <p className="text-gray-600">"カワセミ" の検索結果 - 12件見つかりました</p>
                </div>
                <div className="flex items-center gap-3">
                    <select className="px-4 py-2 border border-gray-200 rounded-lg">
                        <option>関連度順</option>
                        <option>名前順</option>
                        <option>更新日順</option>
                    </select>
                    <button
                        onClick={() => setCurrentScreen('register')}
                        className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium"
                    >
                        <Plus size={18} className="inline mr-2" />
                        新規登録
                    </button>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    { id: 1, name: 'カワセミ', latin: 'Alcedo atthis', category: '鳥類', photos: 8, lastUpdate: '2日前', featured: true, rarity: '普通', location: '池周辺' },
                    { id: 2, name: 'ヤマセミ', latin: 'Megaceryle lugubris', category: '鳥類', photos: 3, lastUpdate: '1週間前', featured: false, rarity: '希少', location: '渓流' },
                    { id: 3, name: 'アカショウビン', latin: 'Halcyon coromanda', category: '鳥類', photos: 5, lastUpdate: '3日前', featured: true, rarity: '希少', location: '森林' }
                ].map((species) => (
                    <div key={species.id} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                        <div className="h-48 bg-gradient-to-br from-blue-200 to-cyan-300 rounded-t-2xl relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-60">
                                🐦
                            </div>
                            {species.featured && (
                                <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-800 px-2 py-1 rounded-full text-xs font-bold">
                                    <Star size={12} className="inline mr-1" />
                                    注目
                                </div>
                            )}
                            <div className="absolute top-3 left-3">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${species.rarity === '極希少' ? 'bg-red-500 text-white' :
                                        species.rarity === '希少' ? 'bg-orange-100 text-orange-800' :
                                            'bg-green-100 text-green-800'
                                    }`}>
                                    {species.rarity}
                                </span>
                            </div>
                            <div className="absolute bottom-3 left-3 bg-black/60 text-white px-2 py-1 rounded-lg text-xs">
                                📷 {species.photos}枚
                            </div>
                        </div>

                        <div className="p-5">
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-800 mb-1">{species.name}</h3>
                                    <p className="text-sm text-gray-500 italic">{species.latin}</p>
                                </div>
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                    {species.category}
                                </span>
                            </div>

                            <div className="space-y-2 mb-4 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                    <MapPin size={14} />
                                    <span>{species.location}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={14} />
                                    <span>最終更新: {species.lastUpdate}</span>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <button className="flex-1 py-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg text-sm font-medium transition-colors">
                                    詳細表示
                                </button>
                                <button
                                    onClick={() => setCurrentScreen('edit')}
                                    className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors"
                                >
                                    <Edit3 size={16} />
                                </button>
                                <button
                                    onClick={() => setShowDeleteModal(true)}
                                    className="px-3 py-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default Index;