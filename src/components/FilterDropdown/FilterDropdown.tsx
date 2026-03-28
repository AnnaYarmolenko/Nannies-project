import { useState } from 'react';
import Chevron from '@/assets/chevron-down.svg?react';
import { Button } from '../Button/Button';
import styles from "./FilterDropdown.module.css";
import { type FilterOption } from '@/constants/filterOption';


type FilterDropdownProps = {
    value: FilterOption;
    onChange: (value:FilterOption)=> void;
}
export function FilterDropdown({value, onChange}:FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect =(val:FilterOption)=>{
    onChange(val);
    setIsOpen(false);
  }

  return (
    <div>
      <Button variant='primary' onClick={()=>setIsOpen(prev=>!prev)} className={styles.button}>
        {value}
        <span>
          <Chevron />
        </span>
      </Button>

      {isOpen && (
        <ul className={styles.dropdown}>
          <li>
            <button onClick={()=>handleSelect('A to Z')}>A to Z</button>
          </li>
          <li>
            <button onClick={()=>handleSelect('Z to A')}>Z to A</button>
          </li>
          <li>
            <button onClick={()=>handleSelect('Less than 17$')}>Less than 17$</button>
          </li>
          <li>
            <button onClick={()=>handleSelect('Greater than 17$')}>Greater than 17$</button>
          </li>
          <li>
            <button onClick={()=>handleSelect('Popular')}>Popular</button>
          </li>
          <li>
            <button onClick={()=>handleSelect('Not popular')}>Not popular</button>
          </li>
          <li>
            <button onClick={()=>handleSelect('Show all')}>Show all</button>
          </li>
        </ul>
      )}
    </div>
  );
}
