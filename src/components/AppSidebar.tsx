import { Home, Users, Syringe, Heart, PlusCircle } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { useLanguage } from '@/contexts/LanguageContext';
import farmHero from '@/assets/farm-hero.jpg';

const navigationItems = [
  { title: 'nav.dashboard', url: '/', icon: Home },
  { title: 'nav.cattle', url: '/cattle', icon: Users },
  { title: 'nav.vaccinations', url: '/vaccinations', icon: Syringe },
  { title: 'nav.adoptions', url: '/adoptions', icon: Heart },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const { t } = useLanguage();
  const currentPath = location.pathname;
  const collapsed = state === 'collapsed';

  const isActive = (path: string) => currentPath === path;
  const isExpanded = navigationItems.some((item) => isActive(item.url));

  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-muted/50';

  return (
    <Sidebar className={collapsed ? 'w-14' : 'w-64'}>
      <SidebarContent>
        {!collapsed && (
          <div className="p-4">
            <img 
              src={farmHero} 
              alt="Farm" 
              className="w-full h-24 object-cover rounded-lg mb-4" 
            />
          </div>
        )}
        
        <SidebarGroup>
          <SidebarGroupLabel>{!collapsed && t('nav.dashboard')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild>
                      <NavLink 
                        to={item.url} 
                        end 
                        className={getNavClass}
                      >
                        <Icon className="h-4 w-4" />
                        {!collapsed && <span>{t(item.title)}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink 
                    to="/add-cow" 
                    className="text-accent hover:bg-accent/10"
                  >
                    <PlusCircle className="h-4 w-4" />
                    {!collapsed && <span>{t('add.cow')}</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}