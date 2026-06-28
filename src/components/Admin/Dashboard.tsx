import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Coins, Users, Shield, TrendingUp, Flame, Plus, Crown, LayoutGrid } from 'lucide-react';
import { toast } from 'sonner';
import { getAllUsers, saveUser, UserAccount, getSystemSettings, saveSystemSettings } from '../../lib/db';

const VerifiedBadge = () => (
  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-bold text-blue-400 uppercase tracking-wider ml-2">
    <Crown className="w-3 h-3 text-yellow-500" />
    Official
  </div>
);

export const AdminDashboard = () => {
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [economy, setEconomy] = useState({
    vantagePrice: 0.60,
    circulatingSupply: 0,
    totalVolume: 0
  });
  const [boardroomsEnabled, setBoardroomsEnabled] = useState(true);

  const loadData = async () => {
    const allUsers = await getAllUsers();
    setUsers(allUsers);

    const settings = await getSystemSettings();
    setBoardroomsEnabled(settings.boardroomsEnabled);

    // Calculate global metrics
    const supply = allUsers.reduce((sum, u) => sum + (u.vantageBalance || 0), 0);
    const volume = allUsers.reduce((sum, u) => sum + (u.balance || 0), 0);
    
    setEconomy(prev => ({
      ...prev,
      circulatingSupply: supply,
      totalVolume: volume
    }));
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleAdjustBalance = async (userId: string, amount: number, isVantage: boolean) => {
    const userToUpdate = users.find(u => u.id === userId);
    if (!userToUpdate) return;

    if (isVantage) {
      userToUpdate.vantageBalance = Math.max(0, (userToUpdate.vantageBalance || 0) + amount);
    } else {
      userToUpdate.balance = Math.max(0, (userToUpdate.balance || 0) + amount);
    }

    await saveUser(userToUpdate);
    toast.success(`Balance adjusted for ${userToUpdate.username}`);
    loadData();
  };

  const handlePriceChange = (newPrice: number) => {
    setEconomy(prev => ({ ...prev, vantagePrice: newPrice }));
    toast.success(`Vantage Coin price updated to $${newPrice.toFixed(2)}`);
  };

  const handleToggleBoardrooms = async (enabled: boolean) => {
    setBoardroomsEnabled(enabled);
    await saveSystemSettings({ id: 'global', boardroomsEnabled: enabled });
    toast.info(`Boardrooms ${enabled ? 'enabled' : 'disabled'} for public users`);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-zinc-900 border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-400">Vantage Coin Price</p>
                <h3 className="text-2xl font-bold text-primary">${economy.vantagePrice.toFixed(2)}</h3>
              </div>
              <div className="p-3 rounded-full bg-primary/10">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="outline" onClick={() => handlePriceChange(economy.vantagePrice + 0.05)} className="text-[10px] h-7">+0.05</Button>
              <Button size="sm" variant="outline" onClick={() => handlePriceChange(economy.vantagePrice - 0.05)} className="text-[10px] h-7">-0.05</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-400">Circulating Supply</p>
                <h3 className="text-2xl font-bold">V {economy.circulatingSupply.toLocaleString()}</h3>
              </div>
              <div className="p-3 rounded-full bg-blue-500/10">
                <Coins className="w-5 h-5 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-400">Total Users</p>
                <h3 className="text-2xl font-bold">{users.length}</h3>
              </div>
              <div className="p-3 rounded-full bg-purple-500/10">
                <Users className="w-5 h-5 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-400">Economic Health</p>
                <h3 className="text-2xl font-bold text-green-500">STABLE</h3>
              </div>
              <div className="p-3 rounded-full bg-green-500/10">
                <Shield className="w-5 h-5 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-zinc-900 border-white/5 border-primary/20 bg-gradient-to-br from-zinc-900 to-primary/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <LayoutGrid className="w-5 h-5 text-primary" />
                Boardroom Master Switch
              </CardTitle>
              <CardDescription>Completely hide or show the collaborative boardrooms tab from public access</CardDescription>
            </div>
            <Switch 
              checked={boardroomsEnabled} 
              onCheckedChange={handleToggleBoardrooms}
              className="data-[state=checked]:bg-primary"
            />
          </div>
        </CardHeader>
      </Card>

      <Card className="bg-zinc-900 border-white/5">
        <CardHeader>
          <CardTitle>Global User Wallets</CardTitle>
          <CardDescription>Monitor and adjust balances globally across all Vantage accounts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-zinc-400 uppercase border-b border-white/5">
                <tr>
                  <th className="px-4 py-3">User</th>
                  <th className="px-4 py-3">USD Balance</th>
                  <th className="px-4 py-3">Vantage Coins</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium flex items-center">
                          {u.username}
                          {u.isVerified && <VerifiedBadge />}
                        </span>
                        <span className="text-[10px] text-zinc-500">{u.id}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">${u.balance.toLocaleString()}</td>
                    <td className="px-4 py-4">V {u.vantageBalance?.toLocaleString() || 0}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <div className="flex flex-col gap-1">
                          <span className="text-[9px] text-zinc-500 text-center uppercase">USD</span>
                          <div className="flex gap-1">
                            <button onClick={() => handleAdjustBalance(u.id, 100, false)} className="p-1 rounded bg-green-500/10 hover:bg-green-500/20 text-green-500"><Plus className="w-3 h-3" /></button>
                            <button onClick={() => handleAdjustBalance(u.id, -100, false)} className="p-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-500"><Flame className="w-3 h-3" /></button>
                          </div>
                        </div>
                        <div className="w-px h-8 bg-white/5 mx-1" />
                        <div className="flex flex-col gap-1">
                          <span className="text-[9px] text-zinc-500 text-center uppercase">Vantage</span>
                          <div className="flex gap-1">
                            <button onClick={() => handleAdjustBalance(u.id, 10, true)} className="p-1 rounded bg-blue-500/10 hover:bg-blue-500/20 text-blue-400"><Plus className="w-3 h-3" /></button>
                            <button onClick={() => handleAdjustBalance(u.id, -10, true)} className="p-1 rounded bg-orange-500/10 hover:bg-orange-500/20 text-orange-400"><Flame className="w-3 h-3" /></button>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
