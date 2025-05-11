import { useState } from "react";
import { Tabs, Tab } from "@headlessui/react";
import { useAuth } from "../hooks/useAuth";
import ProfileInfo from "../components/profile/ProfileInfo";
import MyExchanges from "../components/profile/MyExchanges";
import CreateBook from "../components/profile/CreateBook";
import AdminStats from "../components/profile/AdminStats";

export default function ProfilePage() {
  const { user } = useAuth();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const isAdmin = user?.role === "ADMIN";

  const tabs = [
    { name: "Личная информация", component: <ProfileInfo /> },
    { name: "Мои обмены", component: <MyExchanges /> },
    { name: "Создать карточку", component: <CreateBook /> },
  ];

  if (isAdmin) {
    tabs.push({ name: "Статистика", component: <AdminStats /> });
  }

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-3xl font-bold mb-6">Профиль пользователя</h2>

      <Tabs selectedIndex={selectedIndex} onChange={setSelectedIndex}>
        <Tabs.List className="flex space-x-4 border-b mb-6">
          {tabs.map((tab, idx) => (
            <Tabs.Tab
              key={idx}
              className={({ selected }) =>
                selected
                  ? "border-b-2 border-orange-500 pb-2 text-orange-600 font-semibold"
                  : "pb-2 hover:text-orange-500"
              }
            >
              {tab.name}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        {tabs.map((tab, idx) => (
          <Tabs.Panel key={idx}>{tab.component}</Tabs.Panel>
        ))}
      </Tabs>
    </div>
  );
}
