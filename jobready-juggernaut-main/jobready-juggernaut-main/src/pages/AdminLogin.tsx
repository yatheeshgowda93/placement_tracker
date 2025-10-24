import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Very small demo auth: accept admin@admin.com with password admin123
    if (email === 'admin@admin.com' && password === 'admin123') {
      localStorage.setItem('admin', JSON.stringify({ email }));
      toast.success('Admin login successful');
      navigate('/admin');
    } else {
      toast.error('Invalid admin credentials');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-main flex items-center justify-center p-6">
      <Card className="p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Administrator Sign In</h2>
        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <Label>Email</Label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <Label>Password</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="flex justify-end">
            <Button type="submit" className="bg-gradient-primary">Sign In</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AdminLogin;
