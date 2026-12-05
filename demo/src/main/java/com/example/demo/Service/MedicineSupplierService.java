package com.example.demo.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.MedicineSupplierDAO;
import com.example.demo.Model.MedicineSupplier;

@Service
public class MedicineSupplierService {

    private final MedicineSupplierDAO medicineSupplierDAO;

    public MedicineSupplierService(MedicineSupplierDAO medicineSupplierDAO) {
        this.medicineSupplierDAO = medicineSupplierDAO;
    }

    public MedicineSupplier addSupplier(MedicineSupplier supplier) {
        return medicineSupplierDAO.save(supplier);
    }

    public List<MedicineSupplier> getAllSuppliers() {
        return medicineSupplierDAO.findAll();
    }

    public Optional<MedicineSupplier> getSupplierById(Long id) {
        return medicineSupplierDAO.findById(id);
    }

    public Optional<MedicineSupplier> updateSupplier(Long id, MedicineSupplier supplier) {
        return medicineSupplierDAO.findById(id).map(existingSupplier -> {
            existingSupplier.setSupplierName(supplier.getSupplierName());
            existingSupplier.setCompanyName(supplier.getCompanyName());
            existingSupplier.setEmail(supplier.getEmail());
            existingSupplier.setPhone(supplier.getPhone());
            existingSupplier.setCity(supplier.getCity());
            existingSupplier.setSuppliedCategory(supplier.getSuppliedCategory());
            existingSupplier.setRegistrationDate(supplier.getRegistrationDate());
            return medicineSupplierDAO.save(existingSupplier);
        });
    }

    public boolean deleteSupplier(Long id) {
        if (medicineSupplierDAO.findById(id).isEmpty()) {
            return false;
        }
        medicineSupplierDAO.deleteById(id);
        return true;
    }
}
