import { useState } from "react";
import { Lock, Shield, Smartphone, LogOut, KeyRound } from "lucide-react";

export default function SecuritySettings() {
    const [twoFactor, setTwoFactor] = useState(false);

    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h2 className="text-xl font-semibold">Security Settings</h2>
                <p className="text-sm text-muted-foreground">Manage your account security and authentication preferences.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Change Password */}
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-primary/10 text-primary rounded-lg"><KeyRound size={20} /></div>
                        <h3 className="font-semibold text-lg">Change Password</h3>
                    </div>

                    <div className="space-y-3">
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium uppercase text-muted-foreground">Current Password</label>
                            <input type="password" placeholder="••••••••" className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium uppercase text-muted-foreground">New Password</label>
                            <input type="password" placeholder="••••••••" className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium uppercase text-muted-foreground">Confirm New Password</label>
                            <input type="password" placeholder="••••••••" className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-transparent focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                        </div>
                    </div>

                    <div className="pt-2">
                        <button className="w-full py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">Update Password</button>
                    </div>
                </div>

                {/* 2FA & Sessions */}
                <div className="space-y-6">
                    {/* 2FA */}
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-500/10 text-blue-600 rounded-lg"><Smartphone size={20} /></div>
                                <div>
                                    <h3 className="font-semibold text-lg">Two-Factor Authentication</h3>
                                    <p className="text-sm text-muted-foreground">Add an extra layer of security.</p>
                                </div>
                            </div>
                            <div className="relative inline-block w-12 h-6 rounded-full bg-muted cursor-pointer transition-colors" onClick={() => setTwoFactor(!twoFactor)}>
                                <div className={`absolute left-1 top-1 w-4 h-4 rounded-full transition-transform ${twoFactor ? 'translate-x-6 bg-primary' : 'bg-muted-foreground'}`}></div>
                            </div>
                        </div>
                        {twoFactor && (
                            <div className="mt-4 p-3 bg-secondary/50 rounded-lg text-sm border border-border">
                                <p className="mb-2">Scan this QR code with your authenticator app.</p>
                                <div className="h-32 w-32 bg-white mx-auto rounded-lg border border-gray-200 flex items-center justify-center text-xs text-gray-400">
                                    [QR Code Placeholder]
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Active Sessions */}
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-green-500/10 text-green-600 rounded-lg"><Shield size={20} /></div>
                            <h3 className="font-semibold text-lg">Active Sessions</h3>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                    <div>
                                        <p className="text-sm font-medium">Windows PC - Chrome</p>
                                        <p className="text-xs text-muted-foreground">Cupertino, CA • Current Session</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-border opacity-70">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                                    <div>
                                        <p className="text-sm font-medium">iPhone 13 - Safari</p>
                                        <p className="text-xs text-muted-foreground">Cupertino, CA • Active 2 hrs ago</p>
                                    </div>
                                </div>
                                <button className="text-muted-foreground hover:text-destructive transition-colors"><LogOut size={16} /></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
