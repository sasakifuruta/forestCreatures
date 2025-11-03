import Header from "../../components/Header";
import { Plus, User, Edit3, Users} from 'lucide-react';

const Index = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <Header />
        <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
                            <Users className="mr-3" size={28} />
                            チームメンバー管理
                        </h2>
                        <p className="text-gray-600">ビジターセンタースタッフのアカウント管理</p>
                    </div>
                    <button className="px-6 py-3 text-green-700 rounded-xl font-medium">
                        <Plus className="inline mr-2" size={18} />
                        新しいメンバーを招待
                    </button>
                </div>

                <div className="space-y-4">
                    {[
                        { name: '田中 太郎', email: 'tanaka@example.com', role: '管理者', status: 'アクティブ', lastLogin: '2時間前' },
                        { name: '佐藤 花子', email: 'sato@example.com', role: 'スタッフ', status: 'アクティブ', lastLogin: '1日前' },
                        { name: '山田 次郎', email: 'yamada@example.com', role: 'スタッフ', status: '休止中', lastLogin: '1週間前' }
                    ].map((member, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                    <User size={24} className="text-green-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">{member.name}</h3>
                                    <p className="text-sm text-gray-600">{member.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span 
                                    className={`px-3 py-1 rounded-full text-xs font-medium 
                                              ${member.status === 'アクティブ' 
                                                ? 'bg-green-100 text-green-800' 
                                                : 'bg-gray-100 text-gray-600'
                                              }`}
                                >
                                    {member.status}
                                </span>
                                <span className="text-sm text-gray-500">
                                    {member.lastLogin}
                                </span>
                                <button className="p-2 hover:bg-gray-100 rounded-lg">
                                    <Edit3 size={16} className="text-gray-600" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

export default Index;