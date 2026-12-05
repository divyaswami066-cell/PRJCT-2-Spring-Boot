package com.example.demo.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.example.demo.Model.MedicineSupplier;
import com.example.demo.Repository.MedicineSupplierRepository;

@Repository
public class MedicineSupplierDAO {

    private final MedicineSupplierRepository medicineSupplierRepository;

    @Autowired
    public MedicineSupplierDAO(MedicineSupplierRepository medicineSupplierRepository) {
        this.medicineSupplierRepository = medicineSupplierRepository;
    }

    public MedicineSupplier save(MedicineSupplier supplier) {
        return medicineSupplierRepository.save(supplier);
    }

    public List<MedicineSupplier> findAll() {
        return medicineSupplierRepository.findAll();
    }

    public Optional<MedicineSupplier> findById(Long id) {
        return medicineSupplierRepository.findById(id);
    }

    public void deleteById(Long id) {
        medicineSupplierRepository.deleteById(id);
    }
}
