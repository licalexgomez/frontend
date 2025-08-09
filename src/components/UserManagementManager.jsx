import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Switch } from './ui/switch';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  User,
  Settings,
  Shield,
  Bell,
  Camera,
  Key,
  Mail,
  Phone,
  Save,
  Upload,
  Eye,
  EyeOff,
  Check,
  AlertTriangle,
  Palette,
  Globe,
  Clock
} from 'lucide-react';
import { mockUser } from '../mock';

const UserManagementManager = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [user, setUser] = useState(mockUser);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Form states
  const [profileForm, setProfileForm] = useState({
    name: user.name,
    email: user.email,
    phone: '+1 234 567 8900',
    bio: 'Administrador principal de Scape Events con más de 5 años de experiencia en gestión de eventos.',
    location: 'Madrid, España',
    website: 'https://scapeevents.com'
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    eventReminders: true,
    marketingEmails: false,
    securityAlerts: true,
    weeklyReports: true
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    loginAlerts: true,
    sessionTimeout: '30',
    passwordExpiry: '90'
  });

  const [dashboardPreferences, setDashboardPreferences] = useState({
    theme: 'dark',
    language: 'es',
    timezone: 'Europe/Madrid',
    dateFormat: 'dd/mm/yyyy',
    defaultView: 'overview'
  });

  const handleProfileUpdate = () => {
    setUser(prev => ({
      ...prev,
      name: profileForm.name,
      email: profileForm.email
    }));
    // Mock success message
    alert('Perfil actualizado exitosamente');
  };

  const handlePasswordChange = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres');
      return;
    }
    // Mock success
    alert('Contraseña cambiada exitosamente');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleAvatarUpload = () => {
    // Mock file upload
    const newAvatar = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face';
    setUser(prev => ({ ...prev, avatar: newAvatar }));
    alert('Foto de perfil actualizada');
  };

  const handleNotificationToggle = (setting) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleSecurityToggle = (setting) => {
    setSecuritySettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handlePreferenceChange = (setting, value) => {
    setDashboardPreferences(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Gestión de Usuario</h1>
          <p className="text-purple-300 mt-2">Administra tu perfil y configuraciones</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-black/30 border border-purple-500/30">
          <TabsTrigger 
            value="profile" 
            className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-purple-300"
          >
            <User className="h-4 w-4 mr-2" />
            Perfil
          </TabsTrigger>
          <TabsTrigger 
            value="security" 
            className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-purple-300"
          >
            <Shield className="h-4 w-4 mr-2" />
            Seguridad
          </TabsTrigger>
          <TabsTrigger 
            value="notifications" 
            className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-purple-300"
          >
            <Bell className="h-4 w-4 mr-2" />
            Notificaciones
          </TabsTrigger>
          <TabsTrigger 
            value="preferences" 
            className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-purple-300"
          >
            <Settings className="h-4 w-4 mr-2" />
            Preferencias
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
            {/* Profile Picture Card */}
            <Card className="bg-black/40 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Camera className="h-5 w-5 mr-2" />
                  Foto de Perfil
                </CardTitle>
                <CardDescription className="text-purple-300">
                  Cambia tu imagen de perfil
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="flex flex-col items-center space-y-4">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="bg-purple-600 text-white text-2xl">
                      {user.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <Button 
                      onClick={handleAvatarUpload}
                      className="bg-purple-600 hover:bg-purple-700 mb-2"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Subir Nueva Foto
                    </Button>
                    <p className="text-xs text-purple-400">
                      Formatos: JPG, PNG. Máximo 2MB
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card className="bg-black/40 border-purple-500/30 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Información Personal
                </CardTitle>
                <CardDescription className="text-purple-300">
                  Actualiza tu información personal
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="name" className="text-purple-200">Nombre Completo</Label>
                    <Input
                      id="name"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                      className="bg-black/30 border-purple-500/30 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-purple-200">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                      className="bg-black/30 border-purple-500/30 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-purple-200">Teléfono</Label>
                    <Input
                      id="phone"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="bg-black/30 border-purple-500/30 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="location" className="text-purple-200">Ubicación</Label>
                    <Input
                      id="location"
                      value={profileForm.location}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, location: e.target.value }))}
                      className="bg-black/30 border-purple-500/30 text-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="website" className="text-purple-200">Sitio Web</Label>
                    <Input
                      id="website"
                      value={profileForm.website}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, website: e.target.value }))}
                      className="bg-black/30 border-purple-500/30 text-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="bio" className="text-purple-200">Biografía</Label>
                    <Textarea
                      id="bio"
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, bio: e.target.value }))}
                      className="bg-black/30 border-purple-500/30 text-white h-20"
                      placeholder="Describe tu experiencia y rol en Scape Events..."
                    />
                  </div>
                </div>
                <Button onClick={handleProfileUpdate} className="bg-purple-600 hover:bg-purple-700">
                  <Save className="h-4 w-4 mr-2" />
                  Guardar Cambios
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Change Password */}
            <Card className="bg-black/40 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Key className="h-5 w-5 mr-2" />
                  Cambiar Contraseña
                </CardTitle>
                <CardDescription className="text-purple-300">
                  Actualiza tu contraseña de acceso
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="currentPassword" className="text-purple-200">Contraseña Actual</Label>
                  <div className="relative">
                    <Input
                      id="currentPassword"
                      type={showPassword ? 'text' : 'password'}
                      value={passwordForm.currentPassword}
                      onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                      className="bg-black/30 border-purple-500/30 text-white pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-purple-400 hover:text-white"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="newPassword" className="text-purple-200">Nueva Contraseña</Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showNewPassword ? 'text' : 'password'}
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                      className="bg-black/30 border-purple-500/30 text-white pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-purple-400 hover:text-white"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="confirmPassword" className="text-purple-200">Confirmar Contraseña</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      className="bg-black/30 border-purple-500/30 text-white pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-purple-400 hover:text-white"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <Button onClick={handlePasswordChange} className="bg-purple-600 hover:bg-purple-700 w-full">
                  <Key className="h-4 w-4 mr-2" />
                  Cambiar Contraseña
                </Button>
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card className="bg-black/40 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Configuración de Seguridad
                </CardTitle>
                <CardDescription className="text-purple-300">
                  Ajusta las opciones de seguridad
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-purple-900/10 border border-purple-500/20">
                  <div>
                    <h4 className="text-white font-medium">Autenticación de Dos Factores</h4>
                    <p className="text-purple-300 text-sm">Protege tu cuenta con 2FA</p>
                  </div>
                  <Switch
                    checked={securitySettings.twoFactorAuth}
                    onCheckedChange={() => handleSecurityToggle('twoFactorAuth')}
                  />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-purple-900/10 border border-purple-500/20">
                  <div>
                    <h4 className="text-white font-medium">Alertas de Inicio de Sesión</h4>
                    <p className="text-purple-300 text-sm">Notifica sobre nuevos inicios</p>
                  </div>
                  <Switch
                    checked={securitySettings.loginAlerts}
                    onCheckedChange={() => handleSecurityToggle('loginAlerts')}
                  />
                </div>
                <div>
                  <Label className="text-purple-200">Tiempo de Sesión (minutos)</Label>
                  <Select value={securitySettings.sessionTimeout} onValueChange={(value) => setSecuritySettings(prev => ({ ...prev, sessionTimeout: value }))}>
                    <SelectTrigger className="bg-black/30 border-purple-500/30 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutos</SelectItem>
                      <SelectItem value="30">30 minutos</SelectItem>
                      <SelectItem value="60">1 hora</SelectItem>
                      <SelectItem value="120">2 horas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-purple-200">Expiración de Contraseña (días)</Label>
                  <Select value={securitySettings.passwordExpiry} onValueChange={(value) => setSecuritySettings(prev => ({ ...prev, passwordExpiry: value }))}>
                    <SelectTrigger className="bg-black/30 border-purple-500/30 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 días</SelectItem>
                      <SelectItem value="60">60 días</SelectItem>
                      <SelectItem value="90">90 días</SelectItem>
                      <SelectItem value="180">180 días</SelectItem>
                      <SelectItem value="never">Nunca</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="bg-black/40 border-purple-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Configuración de Notificaciones
              </CardTitle>
              <CardDescription className="text-purple-300">
                Personaliza cómo y cuándo recibir notificaciones
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between p-4 rounded-lg bg-purple-900/10 border border-purple-500/20">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-purple-400" />
                    <div>
                      <h4 className="text-white font-medium">Notificaciones por Email</h4>
                      <p className="text-purple-300 text-sm">Recibir alertas en tu email</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={() => handleNotificationToggle('emailNotifications')}
                  />
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-lg bg-purple-900/10 border border-purple-500/20">
                  <div className="flex items-center space-x-3">
                    <Bell className="h-5 w-5 text-purple-400" />
                    <div>
                      <h4 className="text-white font-medium">Notificaciones Push</h4>
                      <p className="text-purple-300 text-sm">Alertas del navegador</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.pushNotifications}
                    onCheckedChange={() => handleNotificationToggle('pushNotifications')}
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-purple-900/10 border border-purple-500/20">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-purple-400" />
                    <div>
                      <h4 className="text-white font-medium">Recordatorios de Eventos</h4>
                      <p className="text-purple-300 text-sm">Alertas antes de eventos</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.eventReminders}
                    onCheckedChange={() => handleNotificationToggle('eventReminders')}
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-purple-900/10 border border-purple-500/20">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-purple-400" />
                    <div>
                      <h4 className="text-white font-medium">Emails de Marketing</h4>
                      <p className="text-purple-300 text-sm">Promociones y novedades</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.marketingEmails}
                    onCheckedChange={() => handleNotificationToggle('marketingEmails')}
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-purple-900/10 border border-purple-500/20">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-purple-400" />
                    <div>
                      <h4 className="text-white font-medium">Alertas de Seguridad</h4>
                      <p className="text-purple-300 text-sm">Avisos de seguridad importantes</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.securityAlerts}
                    onCheckedChange={() => handleNotificationToggle('securityAlerts')}
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-purple-900/10 border border-purple-500/20">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-5 w-5 text-purple-400" />
                    <div>
                      <h4 className="text-white font-medium">Reportes Semanales</h4>
                      <p className="text-purple-300 text-sm">Resumen semanal de actividad</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.weeklyReports}
                    onCheckedChange={() => handleNotificationToggle('weeklyReports')}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-black/40 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Palette className="h-5 w-5 mr-2" />
                  Apariencia
                </CardTitle>
                <CardDescription className="text-purple-300">
                  Personaliza la interfaz del dashboard
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-purple-200">Tema</Label>
                  <Select value={dashboardPreferences.theme} onValueChange={(value) => handlePreferenceChange('theme', value)}>
                    <SelectTrigger className="bg-black/30 border-purple-500/30 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dark">Oscuro</SelectItem>
                      <SelectItem value="light">Claro</SelectItem>
                      <SelectItem value="auto">Automático</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-purple-200">Vista por Defecto</Label>
                  <Select value={dashboardPreferences.defaultView} onValueChange={(value) => handlePreferenceChange('defaultView', value)}>
                    <SelectTrigger className="bg-black/30 border-purple-500/30 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="overview">Resumen</SelectItem>
                      <SelectItem value="events">Eventos</SelectItem>
                      <SelectItem value="contacts">Contactos</SelectItem>
                      <SelectItem value="gamification">Gamificación</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Localización
                </CardTitle>
                <CardDescription className="text-purple-300">
                  Configuración regional y de idioma
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-purple-200">Idioma</Label>
                  <Select value={dashboardPreferences.language} onValueChange={(value) => handlePreferenceChange('language', value)}>
                    <SelectTrigger className="bg-black/30 border-purple-500/30 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="pt">Português</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-purple-200">Zona Horaria</Label>
                  <Select value={dashboardPreferences.timezone} onValueChange={(value) => handlePreferenceChange('timezone', value)}>
                    <SelectTrigger className="bg-black/30 border-purple-500/30 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Europe/Madrid">Madrid (GMT+1)</SelectItem>
                      <SelectItem value="America/New_York">Nueva York (GMT-5)</SelectItem>
                      <SelectItem value="America/Los_Angeles">Los Angeles (GMT-8)</SelectItem>
                      <SelectItem value="Europe/London">Londres (GMT+0)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-purple-200">Formato de Fecha</Label>
                  <Select value={dashboardPreferences.dateFormat} onValueChange={(value) => handlePreferenceChange('dateFormat', value)}>
                    <SelectTrigger className="bg-black/30 border-purple-500/30 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dd/mm/yyyy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="mm/dd/yyyy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-black/40 border-purple-500/30">
            <CardHeader>
              <CardTitle className="text-white">Resumen de Configuraciones</CardTitle>
              <CardDescription className="text-purple-300">
                Vista general de tus preferencias actuales
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-3 rounded-lg bg-purple-900/10 border border-purple-500/20">
                  <h4 className="text-white font-medium mb-2">Seguridad</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-purple-300">2FA:</span>
                      <Badge className={securitySettings.twoFactorAuth ? 'bg-green-900/50 text-green-200' : 'bg-red-900/50 text-red-200'}>
                        {securitySettings.twoFactorAuth ? 'Activado' : 'Desactivado'}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-purple-300">Sesión:</span>
                      <span className="text-purple-200">{securitySettings.sessionTimeout} min</span>
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-purple-900/10 border border-purple-500/20">
                  <h4 className="text-white font-medium mb-2">Notificaciones</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-purple-300">Email:</span>
                      <Badge className={notificationSettings.emailNotifications ? 'bg-green-900/50 text-green-200' : 'bg-red-900/50 text-red-200'}>
                        {notificationSettings.emailNotifications ? 'Activado' : 'Desactivado'}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-purple-300">Push:</span>
                      <Badge className={notificationSettings.pushNotifications ? 'bg-green-900/50 text-green-200' : 'bg-red-900/50 text-red-200'}>
                        {notificationSettings.pushNotifications ? 'Activado' : 'Desactivado'}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-purple-900/10 border border-purple-500/20">
                  <h4 className="text-white font-medium mb-2">Preferencias</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-purple-300">Idioma:</span>
                      <span className="text-purple-200">Español</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-purple-300">Tema:</span>
                      <span className="text-purple-200">Oscuro</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default UserManagementManager;