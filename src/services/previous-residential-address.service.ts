import { apiClient } from '@/lib/api-client';
import { 
  PreviousResidentialAddress, 
  CreatePreviousResidentialAddressDto, 
  UpdatePreviousResidentialAddressDto 
} from '@/types/api';

class PreviousResidentialAddressService {
  // Previous Residential Address CRUD operations
  async createAddress(addressData: CreatePreviousResidentialAddressDto): Promise<PreviousResidentialAddress> {
    return await apiClient.post<PreviousResidentialAddress>('/previous-residential-address', addressData);
  }

  async getAllAddresses(): Promise<PreviousResidentialAddress[]> {
    return await apiClient.get<PreviousResidentialAddress[]>('/previous-residential-address');
  }

  async getAddressById(id: string): Promise<PreviousResidentialAddress> {
    return await apiClient.get<PreviousResidentialAddress>(`/previous-residential-address/${id}`);
  }

  async updateAddress(id: string, addressData: UpdatePreviousResidentialAddressDto): Promise<PreviousResidentialAddress> {
    return await apiClient.patch<PreviousResidentialAddress>(`/previous-residential-address/${id}`, addressData);
  }

  async replaceAddress(id: string, addressData: CreatePreviousResidentialAddressDto): Promise<PreviousResidentialAddress> {
    return await apiClient.put<PreviousResidentialAddress>(`/previous-residential-address/${id}`, addressData);
  }

  async deleteAddress(id: string): Promise<void> {
    return await apiClient.delete<void>(`/previous-residential-address/${id}`);
  }

  // Utility methods
  async getAddressesByResidentId(residentId: string): Promise<PreviousResidentialAddress[]> {
    const addresses = await this.getAllAddresses();
    return addresses.filter(address => address.residentId === residentId);
  }

  async getAddressesByCity(city: string): Promise<PreviousResidentialAddress[]> {
    const addresses = await this.getAllAddresses();
    return addresses.filter(address => address.city === city);
  }

  async getAddressesByGovernorate(governorate: string): Promise<PreviousResidentialAddress[]> {
    const addresses = await this.getAllAddresses();
    return addresses.filter(address => address.governorate === governorate);
  }
}

// Create and export singleton instance
export const previousResidentialAddressService = new PreviousResidentialAddressService();
export default previousResidentialAddressService;