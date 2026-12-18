import { UserApi } from "@/interfaces/user.interface";
import Pagination from "@/components/common/pagination/pagination";
import { usePagination } from "@/hooks/usePagination";

interface Props {
  users: UserApi[];
  onEdit: (user: UserApi) => void;
  onDelete: (id: string) => void;
}

const CARD_THEMES = [
  { bg: "bg-[#C7C4F8]", bar: "bg-[#9E97F0]" },
  { bg: "bg-[#D9F473]", bar: "bg-[#222222]" },
  { bg: "bg-[#EAEAEA]", bar: "bg-[#B5B5B5]" },
];

export function UserTable({ users, onEdit, onDelete }: Props) {

  const { paginatedItems, page, setPage, totalPages } = usePagination(users,8);
  
  if (users.length === 0) {
    return (
      <div className="mt-4 bg-white rounded-[22px] p-8 border border-gray-100 text-center text-sm text-gray-500">
        Aucun utilisateur trouvé.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        { paginatedItems.map((user, index) => {
          const theme = CARD_THEMES[index % CARD_THEMES.length];
          const fullName = `${user.firstName} ${user.lastName}`.trim();
  
          return (
            <div
              key={user.id}
              className="group bg-white rounded-[22px] p-3 border border-gray-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div
                  className={`relative h-28 rounded-[16px] ${theme.bg} flex items-center justify-center transition-transform group-hover:scale-[0.99]`}
                >
                  <svg
                    className="w-8 h-8 text-[#1E1E1E]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
  
                <div className="mt-3 px-1">
                  <h3
                    className="font-bold text-[15px] text-[#1E1E1E] truncate"
                    title={fullName}
                  >
                    {fullName}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">
                    {user.email}
                  </p>
                </div>
              </div>
  
              <div className="mt-3 px-1">
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${theme.bar} w-full`}
                  />
                </div>
  
                <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-end justify-between">
                  <div>
                    <div className="font-bold text-[13px] text-[#1E1E1E]">
                      Compte actif
                    </div>
                    <div className="text-[11px] text-gray-400">
                      Utilisateur
                    </div>
                  </div>
  
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit(user)}
                      title="Modifier"
                      className="w-7 h-7 rounded-full bg-gray-50 hover:bg-[#D9F473] text-gray-700 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                      </svg>
                    </button>
  
                    <button
                      type="button"
                      onClick={() => onDelete(user.id)}
                      title="Supprimer"
                      className="w-7 h-7 rounded-full bg-gray-50 hover:bg-red-100 text-gray-500 hover:text-red-600 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </>
  );
}
