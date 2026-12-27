const today = new Date();

export interface Activity {
  id: number;
  id_travel: number;
  id_category: number;
  name: string;
  description: string;
  location: string;
  start_date: string;
  end_date: string;
  price?: number;
  day?: number;
}

export const DEFAULT_ACTIVITY = {
  id: 0,
  id_travel: 0,
  id_category: 0,
  name: '',
  description: '',
  location: '',
  // start_date: today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0') + 'T' + String(today.getHours()).padStart(2, '0') + ':' + String(today.getMinutes()).padStart(2, '0') + ':00Z',
  // end_date: today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0') + 'T' + String((today.getHours()) % 24).padStart(2, '0') + ':' + String(today.getMinutes()).padStart(2, '0')  + ':00Z',
  start_date: '',
  end_date: '',
  price: 0,
  day: 0,
};
