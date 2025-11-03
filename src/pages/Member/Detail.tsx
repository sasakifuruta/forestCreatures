import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Header from "../../components/Header";
import { UserPlus, Save, ArrowLeft } from "lucide-react";

type Member = {
    name: string;
    email: string;
    role: string;
    status: string;
};

const MemberForm = () => {
    const { id } = useParams(); // 編集時にURLパラメータを取得
    const navigate = useNavigate();
    const location = useLocation();

    // 編集モードの場合はlocation.state経由でデータを受け取る想定
    const existingMember = (location.state as Member) || null;

    const [member, setMember] = useState<Member>({
        name: "",
        email: "",
        role: "スタッフ",
        status: "アクティブ",
    });

    useEffect(() => {
        if (existingMember) {
            setMember(existingMember);
        }
    }, [existingMember]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setMember((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (id) {
            console.log("更新:", member);
        } else {
            console.log("新規登録:", member);
        }
        navigate("/members");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
            <Header />
            <div className="max-w-2xl mx-auto px-4 py-8">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-600 hover:text-green-600 mb-6"
                >
                    <ArrowLeft size={18} />
                    戻る
                </button>

                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <UserPlus size={24} className="text-green-600" />
                        <h2 className="text-2xl font-bold text-gray-800">
                            {id ? "メンバー情報を編集" : "新しいメンバーを招待"}
                        </h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-gray-700 text-sm font-medium mb-1">名前</label>
                            <input
                                type="text"
                                name="name"
                                value={member.name}
                                onChange={handleChange}
                                placeholder="氏名を入力"
                                className="w-full border border-gray-200 rounded-lg 
                                         px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 text-sm font-medium mb-1">メールアドレス</label>
                            <input
                                type="email"
                                name="email"
                                value={member.email}
                                onChange={handleChange}
                                placeholder="example@domain.com"
                                className="w-full border border-gray-200 rounded-lg 
                                         px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 text-sm font-medium mb-1">権限</label>
                            <select
                                name="role"
                                value={member.role}
                                onChange={handleChange}
                                className="w-full border border-gray-200 rounded-lg 
                                         px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
                            >
                                <option>スタッフ</option>
                                <option>管理者</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-gray-700 text-sm font-medium mb-1">ステータス</label>
                            <select
                                name="status"
                                value={member.status}
                                onChange={handleChange}
                                className="w-full border border-gray-200 rounded-lg 
                                         px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
                            >
                                <option>アクティブ</option>
                                <option>休止中</option>
                            </select>
                        </div>

                        <div className="flex justify-end gap-3 pt-4">
                            <button
                                type="button"
                                onClick={() => navigate("/members")}
                                className="px-5 py-2 bg-gray-100 hover:bg-gray-200 
                                         text-gray-600 rounded-lg font-medium"
                            >
                                キャンセル
                            </button>
                            <button
                                type="submit"
                                className="px-5 py-2 bg-green-500 hover:bg-green-600 
                                         text-white rounded-lg font-medium 
                                         flex items-center gap-2"
                            >
                                <Save size={18} />
                                {id ? "更新する" : "登録する"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MemberForm;