import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

interface QuickAction {
  title: string;
  description: string;
  icon: string;
  color: string;
  route: string;
}

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.scss']
})
export class IndexComponent implements OnInit, OnDestroy {
  currentUser: any;
  greetingMessage: string = '';
  showInfoCard: boolean = true;
  currentTime: string = '';
  currentDate: string = '';
  private timeInterval: any;

  // Actions rapides configurables
  quickActions: QuickAction[] = [
    {
      title: 'Tableau de bord',
      description: 'Vue d\'ensemble de vos données',
      icon: 'bi-speedometer2',
      color: '#038552', // Vert SOGEDI
      route: '/admin/dashboard/toutagent'
    },
    {
      title: 'Gestion des projets',
      description: 'Créer et suivre vos projets',
      icon: 'bi-folder-plus',
      color: '#038552', // Vert SOGEDI
      route: '/admin/gestion/projet'
    },
    {
      title: 'Gestion des demandes de mission',
      description: 'Créez et suivez vos demandes de mission',
      icon: 'bi bi-car-front',
      color: '#ff8c00', // Vert SOGEDI
      route: '/admin/gestion/missions'
    },
    {
      title: 'Gestion des demandes d\'absence',
      description: 'Créez et suivez vos demandes d\'absence',
      icon: 'bi bi-calendar-week ',
      color: '#ff8c00', // Vert SOGEDI
      route: '/admin/gestion/absence'
    },
    {
      title: 'Gestion des demandes de congés',
      description: 'Créez et suivez vos demandes de congés',
      icon: 'bi bi-calendar-check',
      color: '#ff8c00', // Vert SOGEDI
      route: '/admin/gestion/conges'
    },
    // {
    //   title: 'Rapports',
    //   description: 'Générer et consulter les rapports',
    //   icon: 'bi-file-earmark-bar-graph',
    //   color: '#ff8c00', // Orange SOGEDI
    //   route: '/reports'
    // },
    {
      title: 'Paramètres',
      description: 'Configurer votre compte',
      icon: 'bi-gear',
      color: '#038552', // Vert SOGEDI
      route: '/admin/security/users/profile/'+ this.getInUuidUser()
    }
  ];

  constructor(
    private tokenService: TokenStorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeComponent();
    this.updateDateTime();
    this.startTimeUpdater();
  }

  ngOnDestroy(): void {
    if (this.timeInterval) {
      clearInterval(this.timeInterval);
    }
  }

  private initializeComponent(): void {
    this.getCurrentUser();
    this.updateGreeting();
    this.setInitialCardState();
  }

  getCurrentUser(): void {
    this.currentUser = this.tokenService.getDataToken();
  }

  getUserTitle(): string {
    if (!this.currentUser?.sexe) return '';
    return this.currentUser.sexe === 'M' ? 'Monsieur' : 'Madame';
  }

  getInUuidUser () {
    console.log('currentUser',this.currentUser)
    return this.currentUser?.uuid
  }
  updateGreeting(): void {
    const currentHour = new Date().getHours();
    
    if (currentHour >= 5 && currentHour < 12) {
      this.greetingMessage = 'Bonjour';
    } else if (currentHour >= 12 && currentHour < 17) {
      this.greetingMessage = 'Bonne après-midi';
    } else if (currentHour >= 17 && currentHour < 21) {
      this.greetingMessage = 'Bonsoir';
    } else {
      this.greetingMessage = 'Bonne nuit';
    }
  }

  getCurrentDate(): string {
    const date = new Date();
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  getCurrentTime(): string {
    return this.currentTime;
  }

  private updateDateTime(): void {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
    this.currentDate = this.getCurrentDate();
  }

  private startTimeUpdater(): void {
    this.timeInterval = setInterval(() => {
      this.updateDateTime();
      // Mettre à jour le message de salutation si l'heure change significativement
      const currentMinute = new Date().getMinutes();
      if (currentMinute === 0) {
        this.updateGreeting();
      }
    }, 60000); // Mise à jour chaque minute
  }

  private setInitialCardState(): void {
    // Vérifier si l'utilisateur a déjà fermé la carte aujourd'hui
    const today = new Date().toDateString();
    const lastClosed = localStorage.getItem('welcomeCardClosed');
    
    if (lastClosed === today) {
      this.showInfoCard = false;
    }
  }

  closeWelcomeCard(): void {
    this.showInfoCard = false;
    // Mémoriser que l'utilisateur a fermé la carte aujourd'hui
    const today = new Date().toDateString();
    localStorage.setItem('welcomeCardClosed', today);
  }

  navigateTo(route: string): void {
    if (route) {
      this.router.navigate([route]);
    }
  }

  // Méthodes utilitaires pour l'interface
  getGreetingIcon(): string {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'bi-sun';
    if (hour >= 12 && hour < 17) return 'bi-sun-fill';
    if (hour >= 17 && hour < 21) return 'bi-sunset';
    return 'bi-moon-stars';
  }

  getWelcomeMessage(): string {
    const messages = [
      'Prêt à conquérir cette journée ?',
      'Que souhaitez-vous accomplir aujourd\'hui ?',
      'Votre espace de travail vous attend !',
      'Bonne productivité !'
    ];
    
    return messages[Math.floor(Math.random() * messages.length)];
  }
}