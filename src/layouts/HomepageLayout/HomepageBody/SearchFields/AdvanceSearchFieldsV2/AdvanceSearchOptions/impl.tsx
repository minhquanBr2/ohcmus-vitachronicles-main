'use client';
import { HISTORY_CONFIG, SEARCH_TAG_CONFIG } from '@configs';
import { useHomepage } from '@contexts';
import { HistorySearch, Tag } from '@shared-components';
import { useCallback, useLayoutEffect, useRef, useMemo } from 'react';
import {v4} from 'uuid';
import './styles.sass';

export function AdvanceSearchOptions() {
  const { onAddAdvancedSearch, search, setSearchLength, history, removeHistory, onLoadSearch, advances } = useHomepage();
  const spanRef = useRef<HTMLSpanElement>(null);

  // Extract active tag types from search
  const activeTagTypes = useMemo(() => {
    return Object.entries(advances)
      .filter(([_, tags]) => tags.length > 0)
      .map(([type]) => type); // ["timeline", "ocr"]
  }, [advances]);

  const isDisabled = (type: string) => activeTagTypes.includes(type);

  const onClickTimeline = useCallback(() => {
    if (!isDisabled(SEARCH_TAG_CONFIG.TIMELINE.id)) {
      onAddAdvancedSearch(SEARCH_TAG_CONFIG.TIMELINE.id + '-' + v4());
    }
  }, [activeTagTypes]);

  const onClickLocation = useCallback(() => {
    if (!isDisabled(SEARCH_TAG_CONFIG.LOCATION.id)) {
      onAddAdvancedSearch(SEARCH_TAG_CONFIG.LOCATION.id + '-' + v4());
    }
  }, [activeTagTypes]);

  const onClickOCR = useCallback(() => {
    if (!isDisabled(SEARCH_TAG_CONFIG.OCR.id)) {
      onAddAdvancedSearch(SEARCH_TAG_CONFIG.OCR.id + '-' + v4());
    }
  }, [activeTagTypes]);

  const onClickConcept = useCallback(() => {
    if (!isDisabled(SEARCH_TAG_CONFIG.CONCEPT.id)) {
      onAddAdvancedSearch(SEARCH_TAG_CONFIG.CONCEPT.id + '-' + v4());
    }
  }, [activeTagTypes]);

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
          <Tag 
            tagType='timeline' 
            onClick={onClickTimeline} 
            disabled={isDisabled(SEARCH_TAG_CONFIG.TIMELINE.id)} 
            className={isDisabled(SEARCH_TAG_CONFIG.TIMELINE.id) ? 'advance-search-options__tag--disabled' : ''}
          >
            Time
          </Tag>
          <Tag 
            tagType='location' 
            onClick={onClickLocation} 
            disabled={isDisabled(SEARCH_TAG_CONFIG.LOCATION.id)} 
            className={isDisabled(SEARCH_TAG_CONFIG.LOCATION.id) ? 'advance-search-options__tag--disabled' : ''}
          >
            Location
          </Tag>
          <Tag 
            tagType='ocr' 
            onClick={onClickOCR} 
            disabled={isDisabled(SEARCH_TAG_CONFIG.OCR.id)} 
            className={isDisabled(SEARCH_TAG_CONFIG.OCR.id) ? 'advance-search-options__tag--disabled' : ''}
          >
            OCR
          </Tag>
          {/* <Tag 
            tagType='concept' 
            onClick={onClickConcept} 
            disabled={isDisabled(SEARCH_TAG_CONFIG.CONCEPT.id)} 
            className={isDisabled(SEARCH_TAG_CONFIG.CONCEPT.id) ? 'advance-search-options__tag--disabled' : ''}
          >
            Concept
          </Tag> */}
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
