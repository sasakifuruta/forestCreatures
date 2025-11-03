import { Search, Plus } from 'lucide-react';
import Header from "../components/Header";

const Home = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <Header />
            <div className="max-w-7xl mx-auto px-4 py-8">
            {/* 検索ヘッダー */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <h1 className="text-3xl font-bold text-center text-green-800 mb-8">🌳トトロの森　生き物リスト🌳</h1>

                <div className="max-w-2xl mx-auto">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="生き物の名前や特徴で検索..."
                            className="w-full px-6 py-4 pr-14 text-lg 
                                       border-2 border-green-200 rounded-2xl 
                                       focus:border-green-400 focus:outline-none 
                                       shadow-sm"
                        />
                        <button className="absolute right-2 top-1/2 
                                          transform -translate-y-1/2 
                                          p-3 bg-green-500 hover:bg-green-600 
                                          text-gray-600 rounded-xl transition-colors">
                            <Search size={20} />
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-3 mt-6 justify-center">
                        {/* TODO:DBのカテゴリマスタを表示 */}
                        {['すべて', '鳥類', '昆虫', '植物', '菌類', '最近追加'].map((tag, index) => (
                            <button 
                                key={index} 
                                className="px-4 py-2 bg-green-100 hover:bg-green-200 
                                         text-green-700 rounded-full text-sm transition-colors">
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* 機能カード */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-green-400 to-emerald-500 
                              text-white rounded-2xl p-6 
                              shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold">新しい発見を登録</h3>
                        <Plus size={28} />
                    </div>
                    <p className="opacity-90">動植物の写真や観察記録を保存します</p>
                </div>

                <div className="bg-white rounded-2xl p-6 
                              shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                        📊 統計情報
                    </h3>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-gray-600">総登録数</span>
                            <span className="font-bold text-green-600">1,247件</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">今月の新規</span>
                            <span className="font-bold text-blue-600">23件</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 
                              shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                        🎯 クイック検索
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                        <button className="p-2 bg-orange-100 hover:bg-orange-200 
                                         rounded-lg text-orange-700 text-sm transition-colors">
                            希少種
                        </button>
                        <button className="p-2 bg-purple-100 hover:bg-purple-200 
                                         rounded-lg text-purple-700 text-sm transition-colors">
                            毒性注意
                        </button>
                        <button className="p-2 bg-blue-100 hover:bg-blue-200 
                                         rounded-lg text-blue-700 text-sm transition-colors">
                            水辺の生物
                        </button>
                        <button className="p-2 bg-yellow-100 hover:bg-yellow-200 
                                         rounded-lg text-yellow-700 text-sm transition-colors">
                            夜行性
                        </button>
                    </div>
                </div>
            </div>

            {/* 最近の活動 */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">最近の登録・更新</h3>
                <div className="space-y-4">
                    {[
                        { name: 'オオムラサキ', type: '昆虫', time: '2時間前', user: '田中さん' },
                        { name: 'クヌギ', type: '樹木', time: '5時間前', user: '佐藤さん' },
                        { name: 'カワセミ', type: '鳥類', time: '1日前', user: '山田さん' }
                    ].map((item, index) => (
                        <div 
                            key={index} 
                            className="flex items-center justify-between 
                                     p-4 bg-gray-50 rounded-lg">
                            <div>
                                <h4 className="font-semibold text-gray-800">
                                    {item.name}
                                </h4>
                                <p className="text-sm text-gray-600">
                                    {item.type} • {item.user}が登録
                                </p>
                            </div>
                            <span className="text-xs text-gray-500">
                                {item.time}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

export default Home;