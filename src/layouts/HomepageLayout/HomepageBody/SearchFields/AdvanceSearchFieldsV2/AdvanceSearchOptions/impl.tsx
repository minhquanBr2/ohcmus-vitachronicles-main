'use client';
import { HISTORY_CONFIG, SEARCH_TAG_CONFIG } from '@configs';
import { useHomepage } from '@contexts';
import { HistorySearch, Tag } from '@shared-components';
import { useCallback, useLayoutEffect, useRef } from 'react';
import {v4} from 'uuid';
import './styles.sass';

export function AdvanceSearchOptions() {
  const { onAddAdvancedSearch, search, setSearchLength, history, removeHistory, onLoadSearch } = useHomepage();
  const spanRef = useRef<HTMLSpanElement>(null);

  const onClickTimeline = useCallback(() => onAddAdvancedSearch(SEARCH_TAG_CONFIG.TIMELINE.id + v4()), [onAddAdvancedSearch]);
  const onClickLocation = useCallback(() => onAddAdvancedSearch(SEARCH_TAG_CONFIG.LOCATION.id + v4()), [onAddAdvancedSearch]);
  const onClickOCR = useCallback(() => onAddAdvancedSearch(SEARCH_TAG_CONFIG.OCR.id + v4()), [onAddAdvancedSearch]);
  const onClickConcept = useCallback(() => onAddAdvancedSearch(SEARCH_TAG_CONFIG.CONCEPT.id + v4()), [onAddAdvancedSearch]);

  useLayoutEffect(() => {
    if (spanRef.current) {
      setSearchLength(spanRef.current.offsetWidth);
    }
  }, [search]);

  return (
    <div className='advance-search-options'>
      <div className='advance-search-options__paramenter-container'>
        <p className='advance-search-options__paramenter-container__title'>
          Add Parameters (optional)
        </p>
        <div className='advance-search-options__paramenter-container__content'>
          <Tag tagType='timeline' onClick={onClickTimeline}>
            Time
          </Tag>
          <Tag tagType='location' onClick={onClickLocation}>
            Location
          </Tag>
          <Tag tagType='ocr' onClick={onClickOCR}>
            OCR
          </Tag>
          <Tag tagType='concept' onClick={onClickConcept}>
            Concept
          </Tag>
        </div>
      </div>

      <div className='advance-search-options__history'>
        <p className='advance-search-options__history__title'>
          Recent Searches
        </p>
        <div className='advance-search-options__history__list'>
          <HistorySearch history={history} onRemove={removeHistory} onClick={onLoadSearch} numberItemsShown={HISTORY_CONFIG.MAX_DISPLAYED_ITEMS}/>
        </div>
      </div>
      <span ref={spanRef} style={{
        zIndex: -1000000,
        position: 'absolute',
        left: -1000000,
        top: -1000000,
      }}>
        {search}
      </span>
    </div>
  );
}
