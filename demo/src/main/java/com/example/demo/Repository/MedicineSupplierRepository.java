
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.Model.MedicineSupplier;

@Repository
public interface MedicineSupplierRepository
        extends JpaRepository<MedicineSupplier, Long> {

}
